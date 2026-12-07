import type { ReactElement } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Grid } from "./Grid";
import { GridItem } from "./GridItem/GridItem";

const meta = {
  title: "Layout/Grid",
  component: Grid,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Grid>;

export default meta;

type Story = StoryObj<typeof Grid>;

const SomeContent = ({ text, height }: { text: string; height?: string }) => {
  const h = height || "1.5aarem";
  return <div style={{ backgroundColor: "#a0dfe1", height: h, padding: "5px" }}>{text}</div>;
};

export const Default: Story = {
  render: (args): ReactElement => (
    <div style={{ backgroundColor: "#14406b" }}>
      <Grid {...args}>
        <GridItem colSpan={4}>
          <SomeContent text="Item 1" />
        </GridItem>
        <GridItem colSpan={4}>
          <SomeContent text="Item 2" />
        </GridItem>
        <GridItem colSpan={4}>
          <SomeContent text="Item 3" />
        </GridItem>

        <GridItem colSpan={4} justifySelf="start">
          <SomeContent text="justify: start" />
        </GridItem>
        <GridItem colSpan={4} justifySelf="center">
          <SomeContent text="justify: center" />
        </GridItem>
        <GridItem colSpan={4} justifySelf="end">
          <SomeContent text="justify: end" />
        </GridItem>

        <GridItem colSpan={12} justifySelf="end" justifySelfMobile="start">
          <SomeContent text="justify:start on mobile, end on desktop." />
        </GridItem>

        <GridItem colSpan={2} alignSelf="start">
          <SomeContent text="High item makes the row tall" height="5rem" />
        </GridItem>
        <GridItem colSpan={2} alignSelf="start">
          <SomeContent text="align: start" />
        </GridItem>
        <GridItem colSpan={4} alignSelf="center">
          <SomeContent text="align: center" />
        </GridItem>
        <GridItem colSpan={4} alignSelf="end">
          <SomeContent text="align: end" />
        </GridItem>
      </Grid>
    </div>
  ),
};
