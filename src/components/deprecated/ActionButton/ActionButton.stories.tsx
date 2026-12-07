import type { Meta, StoryObj } from "@storybook/react-vite";

import { ActionButton } from "./ActionButton";
import { AddNewButton as AddNewButtonComponent } from "./AddNewButton";
import { DeleteButton as DeleteButtonComponent } from "./DeleteButton";
import { HistoryButton as HistoryButtonComponent } from "./HistoryButton";

/**
 * `ActionButton` (og dens derivater) vil bli erstattet av den kommende
 * `SecondaryButton`-komponenten.
 */
const meta: Meta = {
  component: ActionButton,
  title: "Deprecated/Action Button",
  tags: ["deprecated"],
};

export default meta;

type Story = StoryObj<typeof ActionButton>;

export const Default: Story = {
  args: {
    label: "Utfør handling",
  },
  argTypes: {
    onClick: { action: "onClick" },
  },
};

export const AddNewButton = {
  component: AddNewButtonComponent,
  render: () => <AddNewButtonComponent label="Legg til" />,
};

export const DeleteButton = {
  component: DeleteButtonComponent,
  render: () => <DeleteButtonComponent label="Slett" onClick={() => {}} />,
};

export const HistoryButton = {
  component: HistoryButtonComponent,
  render: () => <HistoryButtonComponent label="Historikk" />,
};
