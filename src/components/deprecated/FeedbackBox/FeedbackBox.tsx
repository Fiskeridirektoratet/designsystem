import type { ReactElement } from "react";
import { useEffect, useState } from "react";

import { TextButton } from "@fdir-react/components/deprecated";
import { Cancel } from "@fdir-react/icons";
import { IconWrapper, Typography } from "@fdir-react/index";
import clsx from "clsx";

export interface FeedbackBoxProps {
  name: string;
  text: string;
  variant?: "success" | "error";
  showCloseButton?: boolean;
  closeButtonOnClick?: (e: unknown) => void;
  sticky?: boolean;
  top?: number;
  right?: number;
  autoClose?: boolean;
}

/**
 * @deprecated
 * Use the `Alert` component instead.
 */
export const FeedbackBox = (props: FeedbackBoxProps): ReactElement | null => {
  const {
    name,
    text,
    variant,
    showCloseButton = true,
    closeButtonOnClick,
    sticky = false,
    top = 0,
    right = 0,
    autoClose = false,
  } = props;
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (autoClose && visible) {
      const timeout = setTimeout(() => {
        // Autoclose after 6 seconds
        setVisible(false);
      }, 6000);

      return () => {
        clearTimeout(timeout);
      };
    }

    return () => {};
  }, [visible, autoClose]);

  const renderCloseButton = () =>
    showCloseButton && (
      <TextButton
        className="fdir-feedback-box-div__close-button"
        icon={<IconWrapper source={Cancel} variant="light" ariaHidden={false} />}
        onClick={
          closeButtonOnClick
            ? (e) => {
                setVisible(false);
                closeButtonOnClick(e);
              }
            : () => setVisible(false)
        }
      />
    );

  const stickyStyles = {
    top,
    right,
  };

  return visible ? (
    <div
      key={`fdir-feedback-box ${name}`}
      className={clsx(`fdir-feedback-box-div fdir-feedback-box-div-${variant}`, {
        sticky,
      })}
      style={sticky ? stickyStyles : {}}
    >
      <div className="fdir-feedback-box-div__header">
        <div className="fdir-feedback-box-div__title">
          {text && (
            <Typography variant="body" marginAfter="none" marginBefore="none">
              {text}
            </Typography>
          )}
        </div>
        {renderCloseButton()}
      </div>
    </div>
  ) : null;
};
