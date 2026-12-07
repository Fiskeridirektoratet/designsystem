import type { Meta, StoryObj } from "@storybook/react-vite";

import { PrimaryButton } from "@fdir-react/components/deprecated";

import { ModalWithButton } from "./ModalWithButton";

const meta = {
  title: "Deprecated/Modal/Modal with button",
  component: ModalWithButton,
  tags: ["deprecated"],
} satisfies Meta<typeof ModalWithButton>;

export default meta;
type Story = StoryObj<typeof ModalWithButton>;

export const Default: Story = {
  args: {
    headerElement: <h1>This is a header</h1>,
    borders: true,
    renderButton: (open) => <PrimaryButton label="Open modal" onClick={open} />,
    renderContent: () => (
      <div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt, dolor vel
          tristique euismod, tortor enim efficitur nibh, vel dignissim velit sem ut velit. Praesent
          euismod mauris quis augue gravida, in commodo tortor sollicitudin. Sed vel bibendum dolor.
          Fusce auctor felis vel velit commodo, sed posuere dui feugiat. Integer euismod, orci vel.
        </p>
      </div>
    ),
  },
  render: (args) => (
    <div className="fixed-position-container">
      <ModalWithButton {...args} />
    </div>
  ),
};
