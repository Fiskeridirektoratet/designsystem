import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";

import "../src/styles/main.scss";
import "./custom.scss";

export default definePreview({
  addons: [addonA11y(), addonDocs()],

  parameters: {
    options: {
      storySort: {
        includeNames: true,
        order: [
          "Introduksjon",
          "Design Tokens",
          ["Typografi", "Farger", "Ikoner"],
          "Forms",
          ["Forms", "Docs", "TwoColumnForm", "SingleColumnForm", "*"],
          "*",
          "Deprecated",
        ],
      },
    },

    htmlLang: "nb",

    actions: {
      disable: true,
    },

    docs: {
      codePanel: true,
      toc: {
        headingSelector: "h2, h3",
      },
    },

    controls: {
      disableSaveFromUI: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },

    a11y: {
      test: "todo",
    },
  },

  tags: ["autodocs"],
});
