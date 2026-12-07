import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { ModalDeprecated } from "./ModalDeprecated";

const meta = {
  title: "Deprecated/Modal/Modal",
  component: ModalDeprecated,
  args: {
    headerElement: <h2>Overskrift</h2>,
    borders: true,
    isOpen: false,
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
  parameters: {
    a11y: {
      disable: true,
    },
  },
  tags: ["deprecated"],
} satisfies Meta<typeof ModalDeprecated>;

export default meta;
type Story = StoryObj<typeof ModalDeprecated>;

export const Default = {
  args: {
    isOpen: true,
  },
  render: (args) => (
    <div className="fixed-position-container">
      <ModalDeprecated {...args} />
    </div>
  ),
} satisfies Story;

export const WithOpenButton = {
  render: (args) => {
    const [isOpen, setOpen] = useState(false);

    return (
      <div className="fixed-position-container">
        <button onClick={() => setOpen(true)}>Åpne modal</button>
        <ModalDeprecated {...args} isOpen={isOpen} onClose={() => setOpen(false)} />
      </div>
    );
  },
} satisfies Story;

export const CustomCloseButton = {
  ...WithOpenButton,
  args: {
    noCloseButton: true,
    renderContent: (close) => (
      <div>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec tincidunt, dolor vel
          tristique euismod, tortor enim efficitur nibh, vel dignissim velit sem ut velit. Praesent
          euismod mauris quis augue gravida, in commodo tortor sollicitudin. Sed vel bibendum dolor.
          Fusce auctor felis vel velit commodo, sed posuere dui feugiat. Integer euismod, orci vel.
        </p>
        <button onClick={close}>Lukk</button>
      </div>
    ),
  },
} satisfies Story;
