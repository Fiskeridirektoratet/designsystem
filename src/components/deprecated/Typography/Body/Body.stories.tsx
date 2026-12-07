import type { Meta, StoryObj } from "@storybook/react-vite";

import { Body } from "./Body";

const meta = {
  title: "Deprecated/Typography/Body",
  component: Body,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id:9148%3A5928",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof Body>;

export default meta;
type Story = StoryObj<typeof meta>;

const content = `Body Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua.{' '}
<a onClick={action('link clicked')}>Ut enim ad minim veniam</a>, quis nostrud exercitation
ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
laborum.`;

export const Base: Story = {
  args: {
    children: content,
  },
};
