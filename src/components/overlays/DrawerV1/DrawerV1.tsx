import type { MouseEventHandler, ReactNode } from "react";
import React, { useEffect, forwardRef, useImperativeHandle, useRef, useState } from "react";

import { Typography } from "@fdir-react/components/data-presentation";
import { useMediaQueries } from "@fdir-react/hooks.ts";
import {
  Cancel,
  ClosePanel,
  ClosePanelMobile,
  OpenPanel,
  OpenPanelMobile,
} from "@fdir-react/icons.ts";
import { IconWrapper } from "@fdir-react/index.ts";
import clsx from "clsx";

export type DrawerV1Props = {
  /** Tittel som vises på toppen av draweren */
  title?: string;
  /** "body" er hva som vises i hoveddelen av draweren */
  body?: ReactNode;
  /** Bestemmer om en skal gjømme draweren */
  hideByDefault?: boolean;
  /** En kan legge på en funksjon som skjer når en lukker draweren */
  onDrawerHide?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  /** className for å overstyre css */
  className?: string;
  /** Fjerner default padding på body */
  noBodyPadding?: boolean;
};

export type DrawerV1Handle = {
  hideDrawer: () => void;
  showDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
};

/**
 * Figma lenke: https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=45247-54212&m=dev
 * @experimental Denne komponenten er under utvikling og kan inneholde store endringer før den er stabil.
 */

export const DrawerV1 = forwardRef<DrawerV1Handle, DrawerV1Props>(
  (
    {
      title,
      body,
      hideByDefault = false,
      onDrawerHide,
      className,
      noBodyPadding = false,
    }: DrawerV1Props,
    ref,
  ): React.JSX.Element => {
    const drawerRef = useRef(null);
    const [drawerExpanded, setDrawerExpanded] = useState(!hideByDefault);
    const [hide, setHide] = useState(hideByDefault);
    const { isMobile } = useMediaQueries();
    useImperativeHandle(ref, () => ({
      hideDrawer(): void {
        setHide(true);
        setDrawerExpanded(false);
      },
      showDrawer(): void {
        setHide(false);
        requestAnimationFrame(() => {
          setDrawerExpanded(true);
        });
      },
      openDrawer(): void {
        setDrawerExpanded(true);
      },
      closeDrawer(): void {
        setDrawerExpanded(false);
      },
    }));

    const closeIfEscapePressed = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (drawerExpanded) {
          setDrawerExpanded(false);
        }
      }
    };

    useEffect(() => {
      document.addEventListener("keydown", closeIfEscapePressed);
      return () => {
        document.removeEventListener("keydown", closeIfEscapePressed);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [drawerExpanded]);

    const getToggleIcon = (): typeof ClosePanel => {
      if (isMobile) {
        return drawerExpanded ? ClosePanelMobile : OpenPanelMobile;
      }
      return drawerExpanded ? ClosePanel : OpenPanel;
    };

    return !hide ? (
      <div
        className={clsx("fdir-drawerV1", { expanded: drawerExpanded }, className)}
        ref={drawerRef}
      >
        <div className={clsx("fdir-drawerV1__header", { expanded: drawerExpanded })}>
          <button
            className="fdir-drawerV1__header-button"
            type="button"
            aria-label={drawerExpanded ? "Lukk sidepanel" : "Åpne sidepanel"}
            aria-expanded={drawerExpanded}
            onClick={() => {
              setDrawerExpanded(!drawerExpanded);
            }}
          >
            <IconWrapper source={getToggleIcon()} />
            <Typography
              variant="h4"
              marginBefore="none"
              marginAfter="none"
              className={clsx("fdir-drawerV1__header-title", { expanded: drawerExpanded })}
            >
              {title}
            </Typography>
          </button>
          {drawerExpanded && (
            <div className="fdir-drawerV1__header-content">
              <button
                aria-label="Gjøm sidepanel"
                className="fdir-drawerV1__header-button"
                type="button"
                onClick={(e) => {
                  setHide(true);
                  setDrawerExpanded(false);
                  if (onDrawerHide) {
                    onDrawerHide(e);
                  }
                }}
              >
                <IconWrapper source={Cancel} />
              </button>
            </div>
          )}
        </div>
        <div
          className={clsx(
            "fdir-drawerV1__body",
            { expanded: drawerExpanded },
            {
              "fdir-drawerV1__body--no-padding": noBodyPadding,
            },
          )}
          tabIndex={drawerExpanded ? 0 : -1}
        >
          {!drawerExpanded && (
            <div className="fdir-drawerV1__margin">
              <Typography variant="category">ÅPNE PANEL</Typography>
            </div>
          )}
          <div
            className={clsx("fdir-drawerV1__body-content", {
              "fdir-drawerV1__body-content--no-padding": noBodyPadding,
              "fdir-drawerV1-body-hidden": !drawerExpanded,
            })}
          >
            {body || <></>}
          </div>
        </div>
      </div>
    ) : (
      <></>
    );
  },
);
