import type { Meta, StoryObj } from "@storybook/react-vite";

import { ErrorCardV1, type ErrorCardV1Props } from "./ErrorCardV1";

const meta = {
  title: "layout/ErrorCardV1",
  component: ErrorCardV1,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=47277-20592&m=dev",
    },
    actions: { disable: true },
    layout: "fullscreen",
    docs: {
      canvas: { sourceState: "shown" },
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          alignItems: "center",
          paddingTop: "3rem",
          paddingBottom: "2rem",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ErrorCardV1>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  argTypes: {
    locale: {
      options: ["nb", "nn"],
      control: {
        type: "radio",
        labels: {
          nb: "Bokmål",
          nn: "Nynorsk",
        },
      },
    },
  },
  render(args: ErrorCardV1Props) {
    return <ErrorCardV1 {...args} />;
  },
};
