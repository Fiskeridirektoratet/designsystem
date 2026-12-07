import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  DownloadSmall,
  AttentionSmall,
  ImportSmall,
} from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";

import { TableButtonGroup } from "./TableButtonGroup";

const meta: Meta = {
  component: TableButtonGroup,
  title: "Buttons/TableButtonGroup",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=18868%3A13419&mode=dev",
    },
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof TableButtonGroup>;

export const Default: Story = {
  render: () => (
    <TableButtonGroup>
      <ButtonV1 ariaProps={{ "aria-label": "Sletteknapp" }} icon={DownloadSmall} />
      <ButtonV1 ariaProps={{ "aria-label": "Redigeringsknapp" }} icon={ImportSmall} />
      <ButtonV1 ariaProps={{ "aria-label": "Flere valgs-knapp" }} icon={AttentionSmall} />
    </TableButtonGroup>
  ),
};
