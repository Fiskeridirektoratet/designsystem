import { useRef } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { expect, within, userEvent, screen } from "storybook/test";

import type { ErrorModalHandles, ErrorModalProps } from "./ErrorModal.tsx";

import { ErrorModal } from "./ErrorModal.tsx";

const meta: Meta<typeof ErrorModal> = {
  title: "Feedback/ErrorModal",
  component: ErrorModal,
  parameters: {
    docs: {
      description: {
        component: `
Feilmodal med standardisert tekst og ikon. Brukes når en teknisk feil oppstår ved innsending av skjema.

Figma-lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=48818-173926&m=dev

## Bruk
\`\`\`tsx
<ErrorModal
  ref={errorModalRef}
  onReSubmit={onSubmit}
  locale="nb"
/>
\`\`\`
        `,
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=48818-173926&m=dev",
    },
    a11y: {
      disable: false,
    },
  },
  tags: ["experimental"],
};

export default meta;
type Story = StoryObj<typeof ErrorModal>;

export const Default: Story = {
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=48818-173926&m=dev",
    },
    controls: {
      exclude: ["icon"],
    },
  },
  render: (props: ErrorModalProps) => {
    const ref = useRef<ErrorModalHandles>(null);

    const handleOnReSubmit = () => {
      props.onReSubmit?.();
      ref.current?.close();
    };

    return (
      <div>
        <CallToActionButtonV1 label="Åpne modal" onClick={() => ref.current?.showModal()} />
        <ErrorModal {...props} ref={ref} onReSubmit={handleOnReSubmit} />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const openButton = canvas.getByRole("button", { name: "Åpne modal" });
    await userEvent.click(openButton);

    const title = await screen.findByText("Noe gikk galt");
    await expect(title).toBeVisible();

    const cancelButton = screen.getByRole("button", { name: "Lukk" });
    await userEvent.click(cancelButton);
    await expect(title).not.toBeVisible();

    await userEvent.click(openButton);
    await expect(title).toBeVisible();
    const primaryButton = screen.getByRole("button", { name: "Prøv på nytt" });
    await userEvent.click(primaryButton);
    await expect(title).not.toBeVisible();

    await userEvent.click(openButton);
  },
};
