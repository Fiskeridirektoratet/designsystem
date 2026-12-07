import type { Meta } from "@storybook/react-vite";

import { Tag } from "@fdir-react/components/tag/Tag";

const meta: Meta = {
  title: "Feedback/Tag",
  component: Tag,
  argTypes: {
    variant: {
      options: ["info", "success", "warning", "fail"],
      control: { type: "radio" },
    },
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=52530-193794",
    },
    layout: "centered",
  },
  args: {
    children: "Lite tekst",
    variant: "info",
  },
};

export default meta;

/** Tag til bruk for å vise info. */
export const Default = {
  args: {
    children: "Info tekst",
    variant: "info",
  },
};
