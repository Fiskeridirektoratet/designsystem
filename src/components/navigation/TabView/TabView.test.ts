import { expect, it } from "vitest";

import type { TabOptions } from "./TabView";

import { getFirstValidTab } from "./utils";

const tabs: TabOptions[] = [
  {
    key: 0,
    label: "Tab 1 content",
    disabled: true,
  },
  {
    key: 1,
    label: "Tab 2 content",
  },
  {
    key: 2,
    label: "Tab 3 content",
  },
  {
    key: 3,
    label: "Tab 4 content",
  },
];

it("Components -> TabView -> utils -> getFirstValidTab()", async () => {
  let firstValid = getFirstValidTab(tabs);
  expect(firstValid).toBe(1);

  firstValid = getFirstValidTab(tabs.reverse());
  expect(firstValid).toBe(3);

  firstValid = getFirstValidTab([
    {
      key: 0,
      label: "Tab 1 content",
      disabled: true,
    },
    {
      key: 1,
      label: "Tab 2 content",
      disabled: true,
    },
  ]);
  expect(firstValid).toBe(0);
});
