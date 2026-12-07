import type { ReactElement, ReactNode } from "react";
import { useEffect } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { TextButton } from "@fdir-react/components/deprecated";
import { useMediaQueries } from "@fdir-react/hooks";
import { Cancel } from "@fdir-react/icons";
import clsx from "clsx";

export interface ModalBaseProps {
  onClose?: () => void;
  gray?: boolean;
  borders?: boolean;
  noCloseButton?: boolean;
  headerElement?: ReactNode;
  ariaLabeledBy?: string;
  ariaDescribedBy?: string;
}

export interface ModalDeprecatedProps extends ModalBaseProps {
  isOpen?: boolean;
  renderContent: (closeCallback: () => void) => ReactNode;
}

/**
 * @deprecated
 * @use Modal component instead
 */

export const ModalDeprecated = (props: ModalDeprecatedProps): ReactElement | null => {
  const {
    isOpen = true,
    gray,
    borders,
    headerElement,
    renderContent,
    onClose,
    noCloseButton,
    ariaLabeledBy,
    ariaDescribedBy,
  } = props;

  const { isMobile } = useMediaQueries();

  const close = () => {
    if (onClose) {
      onClose();
    }
  };

  const clickOutsideDetector = (e: MouseEvent) => {
    if (
      onClose &&
      e.target !== null &&
      (e.target as HTMLDivElement).className === "modal-backdrop"
    ) {
      window.removeEventListener("click", clickOutsideDetector);
      close();
    }
  };

  const navigationHandler = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      close();
    }
  };

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("click", clickOutsideDetector);
      window.addEventListener("keydown", navigationHandler);
    } else {
      window.removeEventListener("click", clickOutsideDetector);
      window.removeEventListener("keydown", navigationHandler);
    }
    return () => {
      window.removeEventListener("click", clickOutsideDetector);
      window.removeEventListener("keydown", navigationHandler);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (isOpen) {
    return (
      <div className="modal-backdrop">
        <div
          className={clsx("modal", { gray, borders })}
          role="dialog"
          aria-modal="true"
          aria-labelledby={ariaLabeledBy && ariaLabeledBy}
          aria-describedby={ariaDescribedBy && ariaDescribedBy}
        >
          <div className="modal__header">
            {headerElement}
            {onClose && !noCloseButton && (
              <TextButton
                className="modal__close"
                label={isMobile ? undefined : "Lukk"}
                ariaLabel={isMobile ? "Lukk" : undefined}
                onClick={close}
                icon={<IconWrapper source={Cancel} />}
                aria-hidden
              />
            )}
          </div>
          <div className="modal-content">{renderContent(close)}</div>
        </div>
      </div>
    );
  }
  return null;
};
