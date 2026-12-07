import type { ReactNode } from "react";
import { Fragment, useCallback, useEffect, useState } from "react";

import { IconWrapper } from "@fdir-react/components/assets";
import { Cancel, Info } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import { Popover } from "@fdir-react/components/overlays";

import { TextButton } from "../TextButton";

export type InfoTextPopOverProps = {
  header?: string | ReactNode;
  text: (string | ReactNode)[];
  style?: object;
  button?: boolean;
};

/**
 * @deprecated
 * This component is no longer recommended for usage.
 * @See Can in some cases be replaced by the "HelpTextBox" component: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=24644-10394&t=OVogyOsoCI2JGsi7-4
 */

export const InfoTextPopOver = (props: InfoTextPopOverProps) => {
  const [show, setShow] = useState(false);
  const { text, header, style, button } = props;

  const clickOutsideClass = "infoTextPopOverBackdrop";

  const handleClick = useCallback(
    (e: MouseEvent) => {
      const target = e?.target as Element | null;
      if (target?.classList.contains(clickOutsideClass)) {
        setShow(false);
      }
    },
    [setShow],
  );

  useEffect(() => {
    if (show) {
      window.addEventListener("click", handleClick);
    } else {
      window.removeEventListener("click", handleClick);
    }
  }, [show, handleClick]);

  if (!text) {
    return null;
  }

  const getHeader = () =>
    typeof header !== "string" ? (
      header
    ) : (
      <Typography className="infoTextPopOverHeader" tag="h3" variant="body">
        <b>{header}</b>
      </Typography>
    );

  return (
    <div className="infoTextPopOver">
      <div className="infoTextPopOverContent" style={{ top: "10px", ...style }}>
        {button ? (
          <ButtonV1
            className="infoTextPopOverButtonV1"
            onClick={() => setShow((prev) => !prev)}
            icon={Info}
          />
        ) : (
          <button
            className="infoTextPopOverButton"
            onClick={() => setShow((prev) => !prev)}
            aria-label="Vis mer info"
          >
            <IconWrapper source={Info} />
          </button>
        )}
        {show && (
          <Popover>
            <div className="infoTextPopOverHeaderWrapper">
              {header ? getHeader() : <div />}
              <TextButton
                label="Lukk"
                className="infoTextPopOverCloseButton"
                icon={<IconWrapper source={Cancel} variant="light" />}
                iconBox
                onClick={() => setShow(false)}
              />
            </div>
            {(text as string[]).map((t, i) => {
              const key = `info-${i}`;
              if (typeof t === "string") {
                return (
                  <Typography key={key} tag="p" variant="description">
                    {t}
                  </Typography>
                );
              }
              return <Fragment key={key}>{t}</Fragment>;
            })}
          </Popover>
        )}
      </div>
      {show && <div className={clickOutsideClass} />}
    </div>
  );
};
