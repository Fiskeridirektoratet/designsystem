import React from "react";

import { ComponentIcon, FormIcon, HomeIcon, PaintBrushIcon, TrashIcon } from "@storybook/icons";
import { renderLabel as tagBadgeRenderLabel } from "storybook-addon-tag-badges/manager-helpers";
import { addons, type State } from "storybook/manager-api";
import { create } from "storybook/theming/create";

import "./customUI.css";
import logo from "./Logo_white.svg?url";

const SIDEBAR_NAV_SIZE = 410;

const isDeploymentPreview = window.location.pathname.includes("deploy");
const isLocalHost =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";

if (isDeploymentPreview) {
  document.documentElement.classList.add("deployment-preview");
}

if (isLocalHost) {
  document.documentElement.classList.add("localhost-preview");
}

const withIcon = (Icon: React.ComponentType, label: string) => (
  <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <Icon />
    {label}
  </span>
);

addons.setConfig({
  layout: {
    navSize: SIDEBAR_NAV_SIZE,
    initialActive: "sidebar",
    panelPosition: "bottom",
    showPanel: true,
    showToolbar: true,
  },

  ui: {
    enableShortcuts: false,
  },

  isFullscreen: false,

  layoutCustomisations: {
    showToolbar(state: State, defaultValue: boolean) {
      return state.viewMode === "docs" ? false : defaultValue;
    },
  },

  theme: create({
    base: "light",

    colorPrimary: "#14406b",
    colorSecondary: "#12aeb4",

    appBg: "#e8ecf0",
    appContentBg: "#ffffff",
    appPreviewBg: "#ffffff",
    appBorderColor: "#b9c6d3",
    appBorderRadius: 4,

    fontBase: '"IBM Plex Sans", sans-serif',
    fontCode: '"IBM Plex Mono", monospace',

    textColor: "#04294d",
    textInverseColor: "#ffffff",

    barBg: "#ffffff",
    barTextColor: "#455a73",
    barSelectedColor: "#0d7e82",
    barHoverColor: "#14406b",

    inputBg: "#faffff",
    inputBorder: "#a1b3c4",
    inputTextColor: "#04294d",
    inputBorderRadius: 6,

    buttonBg: "#ffffff",
    buttonBorder: "#a1b3c4",

    brandUrl: new URL(".", document.baseURI).href,
    brandImage: logo,
    brandTarget: "_self",
  }),

  sidebar: {
    showRoots: true,

    renderLabel(item) {
      switch (item.id) {
        case "introduksjon--docs":
          return withIcon(HomeIcon, item.name);

        case "design-tokens":
          return withIcon(PaintBrushIcon, item.name);

        case "buttons":
          return withIcon(ComponentIcon, item.name);

        case "data-presentation":
          return withIcon(ComponentIcon, item.name);

        case "layout":
          return withIcon(ComponentIcon, item.name);

        case "feedback":
          return withIcon(ComponentIcon, item.name);

        case "guidance":
          return withIcon(ComponentIcon, item.name);

        case "inputs":
          return withIcon(ComponentIcon, item.name);

        case "navigation":
          return withIcon(ComponentIcon, item.name);

        case "overlays":
          return withIcon(ComponentIcon, item.name);

        case "templates":
          return withIcon(ComponentIcon, item.name);

        case "forms":
          return withIcon(FormIcon, item.name);

        case "deprecated":
          return withIcon(TrashIcon, item.name);
      }

      return tagBadgeRenderLabel(item);
    },

    collapsedRoots: [
      "design-tokens",
      "assets",
      "buttons",
      "data-presentation",
      "layout",
      "feedback",
      "guidance",
      "inputs",
      "navigation",
      "overlays",
      "templates",
      "deprecated",
    ],
  },

  toolbar: {
    "storybook/a11y/panel": { hidden: true },
    "storybook/background": { hidden: true },
    "storybook/outline": { hidden: true },
    copy: { hidden: true },
    eject: { hidden: true },
    title: { hidden: true },
    zoom: { hidden: true },
    remount: { hidden: true },
    fullscreen: { hidden: true },
  },
});

addons.register("fdir/sidebar-nav-size", (api) => {
  requestAnimationFrame(() => {
    api.setSizes({ navSize: SIDEBAR_NAV_SIZE });
  });
});
