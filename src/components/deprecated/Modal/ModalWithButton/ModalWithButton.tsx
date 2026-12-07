import type { ReactNode } from "react";
import { useState } from "react";

import type { ModalBaseProps } from "../Modal/ModalDeprecated";

import { ModalDeprecated } from "../Modal/ModalDeprecated";

export interface ModalWithButtonBaseProps extends ModalBaseProps {
  renderButton: (openCallback: () => void) => ReactNode;
}

export interface ModalWithButtonProps extends ModalWithButtonBaseProps {
  renderContent: (closeCallback: () => void) => ReactNode;
}
/**
 * @deprecated
 * @use Modal component instead
 */
export const ModalWithButton = (props: ModalWithButtonProps) => {
  const [isOpen, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
  };

  return (
    <>
      {props.renderButton(show)}
      <ModalDeprecated
        {...props}
        isOpen={isOpen}
        onClose={() => {
          setOpen(false);
          if (props.onClose) {
            props.onClose();
          }
        }}
      />
    </>
  );
};
