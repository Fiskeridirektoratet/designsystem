import type { Meta, StoryObj } from "@storybook/react-vite";

import { PrimaryButton } from "../PrimaryButton";
import { ButtonGroupOld } from "./ButtonGroupOld";

const meta: Meta = {
  component: ButtonGroupOld,
  title: "Deprecated/Button group",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=22595-9099&t=QWoG6ba7NT9SE3us-4",
    },
  },
  tags: ["deprecated"],
};

export default meta;

type Story = StoryObj<typeof ButtonGroupOld>;

export const Default: Story = {
  render: () => (
    <ButtonGroupOld>
      <PrimaryButton label="Button 1" />
      <PrimaryButton label="Button 2" />
      <PrimaryButton label="Button 3" />
    </ButtonGroupOld>
  ),
};
