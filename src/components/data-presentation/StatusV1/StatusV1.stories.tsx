import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusV1 } from "./StatusV1";

const meta = {
  title: "Deprecated/StatusV1",
  component: StatusV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35799-4608&m=dev",
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof StatusV1>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Label",
    content: "Content",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32529&m=dev",
    },
  },
};

export const Success: Story = {
  args: {
    ...Default.args,
    type: "success",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32530&m=dev",
    },
  },
};

export const Info: Story = {
  args: {
    ...Default.args,
    type: "info",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32531&m=dev",
    },
  },
};

export const Aware: Story = {
  args: {
    ...Default.args,
    type: "aware",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32532&m=dev",
    },
  },
};

export const Fail: Story = {
  args: {
    ...Default.args,
    type: "fail",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=42635-32533&m=dev",
    },
  },
};

export const Draft: Story = {
  args: {
    label: "Dette er et utkast",
    content: "Masse content",
    type: "draft",
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=43318-44853&m=dev",
    },
  },
};
