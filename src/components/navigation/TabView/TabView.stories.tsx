import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { OrderSmall, DeleteSmall, EditSmall } from "@fdir-react/icons";
import { expect, within } from "storybook/test";

import { TabView } from "./TabView";
import { getFirstValidTab } from "./utils";

const meta = {
  title: "Navigation/TabView",
  component: TabView,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=20139-7842&mode=dev",
    },
  },
} satisfies Meta<typeof TabView>;

export default meta;
type Story = StoryObj<typeof meta>;

const tabsWithIcons = [
  { key: 0, label: "Tab 1", icon: OrderSmall, disabled: true },
  { key: 1, label: "Tab 2", icon: OrderSmall },
  { key: 2, label: "Tab 3", icon: OrderSmall },
  { key: 3, label: "Tab 4", icon: EditSmall },
  { key: 4, label: "Tab 5", icon: DeleteSmall },
  { key: 5, label: "Tab 6", icon: OrderSmall },
  { key: 6, label: "Tab 7", icon: OrderSmall },
  { key: 7, label: "Tab 8", icon: OrderSmall },
];

export const Default: Story = {
  args: {
    tabs: [...tabsWithIcons],
    setActiveTab: () => {},
    activeTab: 0,
    useAnchorTabs: false,
  },
  render(args: Story["args"]) {
    const [activeTab, setActiveTab] = React.useState<number>(getFirstValidTab(tabsWithIcons) || 0);
    return (
      <div>
        <TabView tabs={args.tabs} activeTab={activeTab} setActiveTab={setActiveTab} />
        {activeTab === 1 ? <div>Tab 2 innhold</div> : null}
        {activeTab === 2 ? <div>Tab 3 innhold</div> : null}
        {activeTab === 3 ? <div>Tab 4 innhold</div> : null}
        {activeTab === 4 ? <div>Tab 5 innhold</div> : null}
      </div>
    );
  },
  play: async ({ canvasElement: canvas }) => {
    const rootdiv = canvas.querySelector("div.fdir-tab-view2");
    void expect(rootdiv).not.toHaveClass("mobile");

    const tab2content = await within(canvas).findByText("Tab 2 innhold");
    void expect(tab2content).not.toBeNull();

    const tab3 = await within(canvas).findByText("Tab 3");
    tab3.click();
    const tab3content = await within(canvas).findByText("Tab 3 innhold");
    void expect(tab3content).not.toBeNull();

    const tab4 = await within(canvas).findByText("Tab 4");
    tab4.click();
    const tab4content = await within(canvas).findByText("Tab 4 innhold");
    void expect(tab4content).not.toBeNull();
  },
};
