import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { dummySummaryRows } from "@fdir-react/components/templates/stories-utils";
import { action } from "storybook/actions";

import { Summary } from "./Summary";

type SummaryPropsAndCustomArgs = React.ComponentProps<typeof Summary> & { editable?: boolean };

const meta = {
  title: "Templates/Summary",
  component: Summary,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=21455-11683",
    },
  },
} satisfies Meta<SummaryPropsAndCustomArgs>;

export default meta;
type Story = StoryObj<SummaryPropsAndCustomArgs>;

export const Default: Story = {
  render: (args: SummaryPropsAndCustomArgs) => (
    <Summary
      {...args}
      title="Lord of the Rings"
      editBtnEvent={args.editable ? action("edit LOTR") : undefined}
      deleteBtnEvent={() => {
        alert("One does not simply delete LOTR");
      }}
      isCollapsable={args.isCollapsable}
    />
  ),
  args: {
    isCollapsable: false,
    classname: "dummy-summary",
    title: "Lord of the Rings",
    rows: dummySummaryRows,
    editBtnEvent: action("edit LOTR"),
    editable: true,
  },
};
