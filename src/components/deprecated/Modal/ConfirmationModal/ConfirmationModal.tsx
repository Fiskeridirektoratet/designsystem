import type { ReactNode } from "react";

import clsx from "clsx";

import type { BrandColorsType } from "../../../../helpers/colors";

import { Typography } from "../../../data-presentation/Typography";
import { PrimaryButton } from "../../PrimaryButton";
import { ModalWithButton, type ModalWithButtonBaseProps } from "../ModalWithButton";

export interface FeedbackModalProps extends ModalWithButtonBaseProps {
  cancelLabel: string;
  confirmLabel: string;
  confirmButtonVariant: "primary" | "secondary" | "danger";
  icon: ReactNode;
  iconColor: BrandColorsType;
  header?: string;
  message: ReactNode;
  onConfirm?: () => void;
}
/**
 * @deprecated
 * @use Modal component instead
 */
export const ConfirmationModal = ({
  cancelLabel,
  confirmLabel,
  confirmButtonVariant,
  renderButton,
  icon,
  iconColor,
  header,
  message,
  onConfirm,
}: FeedbackModalProps) => (
  <ModalWithButton
    borders
    noCloseButton
    renderButton={renderButton}
    renderContent={(close) => (
      <>
        <div className="modal__body">
          {typeof message === "string" ? (
            <Typography id="modal-message">{message}</Typography>
          ) : (
            message
          )}
        </div>
        <div className="modal__footer">
          <PrimaryButton onClick={close} label={cancelLabel} variant="complementary" />
          <PrimaryButton
            onClick={() => {
              onConfirm?.();
              close();
            }}
            label={confirmLabel}
            variant={confirmButtonVariant}
          />
        </div>
      </>
    )}
    headerElement={
      <>
        {icon && <span className={clsx("modal__icon", `modal__icon--${iconColor}`)}>{icon}</span>}
        <Typography variant="h3" id="modal-header">
          {header}
        </Typography>
      </>
    }
    ariaLabeledBy="modal-header"
    ariaDescribedBy="modal-message"
  />
);
