/// <reference types="vitest/config" />
/// <reference types="vite/client" />
/// <reference types="vitest" />
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dts from "unplugin-dts/rolldown";
import { defineConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

import packageJson from "./package.json" with { type: "json" };

const dirname = path.dirname(fileURLToPath(import.meta.url));

const assetFileNames = (assetInfo: { names?: string[] }) => {
  if (assetInfo.names?.some((name) => name.endsWith(".css"))) {
    return "style.css";
  }

  return assetInfo.names?.[0] ?? "[name][extname]";
};

const externalPackages = new Set([
  ...Object.keys(packageJson.dependencies ?? {}),
  ...Object.keys(packageJson.peerDependencies ?? {}),
]);

const isExternal = (id: string) => {
  for (const packageName of externalPackages) {
    if (id === packageName || id.startsWith(`${packageName}/`)) {
      return true;
    }
  }

  return false;
};

export default defineConfig(({ command, mode }) => {
  const analyze = mode === "analyze";
  const storybookBuild = process.env.STORYBOOK_BUILD === "true";
  const buildingLibrary = command === "build" && !storybookBuild;

  return {
    devtools: {
      enabled: analyze,
    },

    test: {
      globals: true,
      clearMocks: true,
      projects: [
        {
          extends: true,
          test: {
            name: "unit",
            environment: "jsdom",
            include: ["src/**/*.test.{js,jsx,ts,tsx}"],
            setupFiles: ["./src/test/setup.ts"],
          },
        },
        {
          extends: true,
          cacheDir: "node_modules/.vite-storybook-tests",
          plugins: [
            storybookTest({
              configDir: path.join(dirname, ".storybook-test"),
              disableAddonDocs: true,
            }),
          ],
          test: {
            name: "storybook",
            environment: "node",
            browser: {
              enabled: true,
              headless: true,
              viewport: { width: 1280, height: 800 },
              provider: playwright({}),
              instances: [
                {
                  browser: "chromium",
                },
              ],
            },
            setupFiles: ["./.storybook/vitest.setup.ts"],
          },
        },
      ],
    },
    build: {
      lib: {
        entry: {
          "fdir-react": "src/index.ts",
          buttons: "src/buttons.ts",
          "data-presentation": "src/data-presentation.ts",
          feedback: "src/feedback.ts",
          guidance: "src/guidance.ts",
          inputs: "src/inputs.ts",
          icons: "src/icons.ts",
          layout: "src/layout.ts",
          maps: "src/maps.ts",
          forms: "src/forms/src/index.tsx",
          hooks: "src/hooks.ts",
          navigation: "src/navigation.ts",
          overlays: "src/overlays.ts",
          templates: "src/templates.ts",
        },
      },
      rolldownOptions: {
        external: isExternal,
        checks: {
          pluginTimings: false,
        },
        output: [
          {
            format: "es",
            preserveModules: true,
            preserveModulesRoot: "src",
            entryFileNames: "[name].js",
            assetFileNames,
          },
          {
            format: "cjs",
            preserveModules: true,
            preserveModulesRoot: "src",
            entryFileNames: "[name].cjs",
            assetFileNames,
          },
        ],
      },
    },
    resolve: {
      alias: {
        "@fdir-react": path.resolve(dirname, "src"),
      },
    },
    plugins: [
      react(),
      buildingLibrary &&
        dts({
          tsconfigPath: path.resolve(dirname, "tsconfig.build.json"),
          insertTypesEntry: true,
        }),
      buildingLibrary &&
        viteStaticCopy({
          targets: [
            {
              src: "src/forms/src/translations/*.json",
              rename: { stripBase: 1 },
              dest: "./",
            },
          ],
          hook: "closeBundle",
        }),
    ],
  };
});
