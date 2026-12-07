import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  DownloadSmall,
  UploadFileSmall,
  AttentionSmall,
  ImportSmall,
} from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";

import { ButtonGroup } from "./ButtonGroup";

const meta: Meta = {
  component: ButtonGroup,
  title: "Buttons/ButtonGroup",
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=18868%3A13419&mode=dev",
    },
    layout: "centered",
  },
};

export default meta;

type Story = StoryObj<typeof ButtonGroup>;

/**
 * Standard utforming for ButtonGroup.
 * Eksempel: https://www.figma.com/design/PNcyJcBrZSLP0whIM07UFQ/S%C3%B8knadsportalen?node-id=5044-27725&t=iKM6q2gwYtlFugN8-4&fuid=967001569345381887
 */
export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <ButtonV1 label="Første valg i knappelisten" icon={UploadFileSmall} />
      <ButtonV1 label="Valg i knappelisten" icon={DownloadSmall} />
      <ButtonV1 label="Valg i knappelisten" icon={DownloadSmall} />
      <ButtonV1 label="Valg i knappelisten" icon={DownloadSmall} />
      <ButtonV1 label="Siste valg i knappelisten" icon={ImportSmall} />
      <ButtonV1 label="Handling med større konsekvens" icon={AttentionSmall} negative />
    </ButtonGroup>
  ),
};
