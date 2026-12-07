import React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { expect, within, userEvent, screen } from "storybook/test";

import type { ModalHandles, ModalProps } from "./Modal";

import { Modal } from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Feedback/Modal",
  component: Modal,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?type=design&node-id=28504-16030&mode=dev",
    },
    a11y: {
      disable: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const UsageExample = (props: ModalProps) => {
  const ref = React.useRef<ModalHandles>(null);

  return (
    <div>
      <CallToActionButtonV1 label="Åpne modal" onClick={() => ref.current?.showModal()} />

      <Modal
        {...props}
        ref={ref}
        onConfirm={() => {
          props.onConfirm?.();
          ref.current?.close();
        }}
        onClose={() => {
          props.onClose?.();
          ref.current?.close();
        }}
      >
        {props.children}
      </Modal>
    </div>
  );
};
export const Default: Story = {
  args: {
    title: "Modal tittel her oppe",
    confirmLabel: "Godkjenn",
    cancelLabel: "Lukk",
    dangerousAction: false,
    disableConfirmButton: false,
    confirmOnly: false,
    noContentPadding: false,
    children: (
      <>
        <Typography variant="h4-editorial">En frekk liten overskrift kanskje?</Typography>
        <Typography variant="body">
          Og så gjerne lite brødtekst her da slik at det ser pent og pyntelig ut, skriver man nok
          her så får man gjerne med en linjeskift også
        </Typography>
      </>
    ),
  },

  render: (args) => <UsageExample {...args} />,

  parameters: {
    docs: {
      source: {
        code: `
export const Example = () => {
  // Lager en referanse for åpningsknapp og modal
  const ref = React.useRef<ModalHandles>(null);

  return (
    <>
      <CallToActionButtonV1
        label="Åpne modal"
        onClick={() => ref.current?.showModal()}
      />

      <Modal
        ref={ref}
        title="Modal tittel her oppe"
        confirmLabel="Godkjenn"
        cancelLabel="Lukk"          // viser avbryt-knapp hvis den har en verdi
        dangerousAction={false}       // true => "danger" variant på confirm
        disableConfirmButton={false}  // true => disable confirm-knapp ved en gitt state
        confirmOnly={false}           // true => kan ikke lukkes med ESC eller X
        noContentPadding={false}      // true => fjerner padding rundt children
        onConfirm={() => {
          // Utfør handling på confirm-knapp
          ref.current?.close();
        }}
        onClose={() => {
          // Evt. cleanup
          ref.current?.close();
        }}
      >
        <Typography variant="h4-editorial">
          En frekk liten overskrift kanskje?
        </Typography>
        <Typography variant="body">
          Og så gjerne lite brødtekst her da slik at det ser pent og pyntelig ut, skriver man nok her
          så får man gjerne med en linjeskift også
        </Typography>
      </Modal>
    </>
  );
};
        `.trim(),
      },
    },
  },

  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Find and click "open modal" button
    const modalToggleBtn = canvas.getByRole("button", { name: "Åpne modal" });
    await userEvent.click(modalToggleBtn);

    // Assert modal has been opened, by looking for visible title
    const modalTitle = await screen.findByText("Modal tittel her oppe");
    await expect(modalTitle).toBeVisible();

    // Assert first close option (X button)
    const xButton = screen.getByRole("button", { name: "Lukk" });
    await userEvent.click(xButton);
    await expect(modalTitle).not.toBeVisible();

    // Re-open to assert second close option ('Utfør handling' button)
    await userEvent.click(modalToggleBtn);
    await expect(modalTitle).toBeVisible(); // Expect modal to be open again
    const submitButton = screen.getByRole("button", { name: "Godkjenn" });
    await userEvent.click(submitButton);
    await expect(modalTitle).not.toBeVisible(); // Expect modal to be closed again

    // Finally open the modal again, and leave open, for better story presentation
    await userEvent.click(modalToggleBtn);
  },
};
