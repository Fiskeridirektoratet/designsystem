import type { Meta } from "@storybook/react-vite";

import * as Icons from "@fdir-react/icons";

import { IconWrapper } from ".";

const meta: Meta<typeof IconWrapper> = {
  title: "Assets/Icons/IconWrapper",
  component: IconWrapper,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=18657%3A13067&t=srzL8QF14rX4Cs3R-4",
    },
  },
  argTypes: {
    variant: {
      options: ["light", "dark", "disabled-light", "disabled-dark"],
      control: { type: "radio" },
    },
  },
  tags: ["!autodocs"],
};

export default meta;

export const Playground = {
  tags: ["!dev"],
  argTypes: {
    source: {
      options: Object.keys(Icons),
      mapping: Icons,
      control: { type: "select" },
    },
  },

  args: {
    source: Icons.Add,
  },
};
