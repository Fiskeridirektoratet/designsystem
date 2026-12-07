import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  stories: ["../src/**/*.stories.tsx", "../src/**/*.mdx"],

  addons: ["@storybook/addon-a11y", "@storybook/addon-docs", "storybook-addon-tag-badges"],

  staticDirs: [{ from: "../docs", to: "/docs" }],

  framework: {
    name: "@storybook/react-vite",
    options: {},
  },

  features: {
    sidebarOnboardingChecklist: false,
  },

  core: {
    disableTelemetry: true,
    enableCrashReports: false,
    disableWhatsNewNotifications: true,
  },
});
