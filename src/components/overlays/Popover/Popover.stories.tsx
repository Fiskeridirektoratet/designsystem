import type { ReactElement } from "react";
import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonV1 } from "@fdir-react/components/buttons";

import { Popover } from ".";

const meta = {
  title: "Overlays/Popover",
  component: Popover,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Komponentbibliotek?node-id=8588%3A495",
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <div>
        <h1>Hei</h1>
        <p>Dette er innholdet i denne popoveren.</p>
      </div>
    ),
  },
  render: (args): ReactElement => {
    const [showPopover, setShowPopover] = useState(false);

    return (
      <>
        <ButtonV1 label="Vis meg noe." onClick={() => setShowPopover(!showPopover)} />
        {showPopover && <Popover>{args.children}</Popover>}
      </>
    );
  },
};
