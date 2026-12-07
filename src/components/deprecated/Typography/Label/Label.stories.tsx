import type { Meta, StoryObj } from "@storybook/react-vite";

import { Label } from "./Label";

const meta = {
  title: "Deprecated/Typography/Label",
  component: Label,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id:9148%3A5928",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
  args: {
    children: "Label",
  },
};

export const OptionalFormLabel: Story = {
  render: () => (
    <div>
      <p>This story simulates required labels in forms</p>
      <div className="fdir-box fdir-box--transparent fdir-box--no-horizontal-padding fdir-box--no-vertical-padding fdir-forms-section fdir-two-col__col-right-row fdir-forms-section-optional">
        <div className="fdir-forms-section">
          <Label>Optional form label</Label>
        </div>
      </div>
      <div className="fdir-box fdir-box--transparent fdir-box--no-horizontal-padding fdir-box--no-vertical-padding fdir-forms-section fdir-two-col__col-right-row fdir-forms-section-optional">
        <div className="fdir-forms-section" style={{ maxWidth: "10rem" }}>
          <Label>Multiline optional form label</Label>
        </div>
      </div>
    </div>
  ),
};
