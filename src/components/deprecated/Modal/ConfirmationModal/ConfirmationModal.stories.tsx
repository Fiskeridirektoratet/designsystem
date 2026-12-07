import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconWrapper } from "@fdir-react/components/assets";
import { PrimaryButton } from "@fdir-react/components/deprecated";
import { brandColors } from "@fdir-react/helpers";
import { Attention } from "@fdir-react/icons";
import { expect, userEvent, within, fn } from "storybook/test";

import { ConfirmationModal } from "./ConfirmationModal";

const meta = {
  title: "Deprecated/Modal/Confirmation modal",
  component: ConfirmationModal,
  tags: ["deprecated"],
} satisfies Meta<typeof ConfirmationModal>;

export default meta;
type Story = StoryObj<typeof ConfirmationModal>;

export const Default: Story = {
  args: {
    header: "This is a header",
    cancelLabel: "Get it away from me",
    confirmLabel: "That's cool",
    message: "This message is all up in your face.",
    renderButton: (open) => <PrimaryButton label="Open modal" onClick={open} />,
    confirmButtonVariant: "primary",
    icon: <IconWrapper source={Attention} />,
    iconColor: brandColors.RED,
    onConfirm: fn(),
  },
  render: (args) => (
    <div className="fixed-position-container">
      <ConfirmationModal {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const buttonsInitial: HTMLElement[] = await canvas.findAllByRole("button");
    await expect(buttonsInitial.length).toBe(1);

    // open modal
    const mainButton: HTMLElement = await canvas.findByText("Open modal");
    await userEvent.click(mainButton);

    const buttonsWithModal: HTMLElement[] = await canvas.findAllByRole("button");
    await expect(buttonsWithModal.length).toBe(3);

    const classModalText = canvasElement.getElementsByClassName("modal__body")[0];
    await expect(classModalText.textContent).toBe("This message is all up in your face.");

    // click Cancel
    const cancelButton: HTMLElement = await canvas.findByText("Get it away from me");
    await userEvent.click(cancelButton);
    await expect(args.onConfirm).not.toHaveBeenCalled();

    await expect(classModalText).not.toBeVisible();
    const buttonsAfterClose: HTMLElement[] = await canvas.findAllByRole("button");
    await expect(buttonsAfterClose.length).toBe(1);

    // open modal
    await userEvent.click(mainButton);

    // click confirm
    const confirmButton: HTMLElement = await canvas.findByText("That's cool");
    await userEvent.click(confirmButton);
    await expect(args.onConfirm).toHaveBeenCalled();
  },
};

export const DangerousAction: Story = {
  ...Default,
  args: {
    ...Default.args,
    confirmButtonVariant: "danger",
  },
};
