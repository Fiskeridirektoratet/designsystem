import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { ListPanel } from "@fdir-react/components/deprecated";
import { ListWrapper } from "@fdir-react/components/navigation";
import { TruckSmall } from "@fdir-react/icons";

const meta = {
  title: "Deprecated/ListPanel",

  component: ListPanel,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=25552-12696&mode=dev",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof ListPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Tilknyttet kjøpssted",
    status: "Inaktiv",
    statusColor: "red",
    icon: TruckSmall,
  },
  render(args: Story["args"]) {
    const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      alert("Did a thing");
    };

    const anchorOnlyProps = { ...args, href: "https://fiskeridir.no" };
    const anchorAndOnclickProps = { ...anchorOnlyProps, onClick };

    return (
      <div style={{ width: "100%", maxWidth: "44rem" }}>
        <ListWrapper listType="ListPanel">
          <ListPanel {...args} />
          <ListPanel {...args} />
          <ListPanel {...anchorOnlyProps} />
          <ListPanel {...anchorAndOnclickProps} />
        </ListWrapper>
      </div>
    );
  },
};

export const WithoutStatus: Story = {
  args: {
    title: "Leikvangbukte Landkrabbe",
    details: "H 0012HG",
    icon: TruckSmall,
  },
  render(args: Story["args"]) {
    return (
      <div style={{ width: "100%", maxWidth: "44rem" }}>
        <ListWrapper listType="ListPanel">
          <ListPanel {...args} />
          <ListPanel {...args} />
          <ListPanel {...args} />
          <ListPanel {...args} />
        </ListWrapper>
      </div>
    );
  },
};
