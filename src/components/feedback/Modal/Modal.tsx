import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";

import type { BaseIconProps } from "@fdir-react/components/assets/icons/types";

import { IconWrapper } from "@fdir-react/components/assets";
import { ButtonV1, CallToActionButtonV1 } from "@fdir-react/components/buttons";
import { Typography } from "@fdir-react/components/data-presentation";
import useIsClient from "@fdir-react/hooks/useIsClient";
import { Cancel } from "@fdir-react/icons";
import clsx from "clsx";

export interface ModalHandles {
  showModal: () => void;
  close: () => void;
  scrollTo: (x: number, y: number) => void;
}

export interface ModalProps {
  /** Innhold i modalen */
  children: React.ReactNode;
  /** Overskrift til modalen */
  title: string;
  /** Tekst som vises i handlingsknappen */
  confirmLabel: string;
  /** Valgfri boolsk verdi som bestemmer om handlingsknappen skal vises som deaktivert eller ikke */
  disableConfirmButton?: boolean;
  /** Valgfri streng verdi om hva avbrytknappen sinn tekst skal være. Hvis den ikke er oppgitt så vises en 'X' oppe i høyre hjørnet og ingen avbrytknapp er vist */
  cancelLabel?: string;
  /** Valgfri boolsk verdi som bestemmer om handlingsknappen skal vises som 'danger' variant */
  dangerousAction?: boolean;
  /** Valgfri ikon som vises oppe i venstre hjørnet i modalen */
  icon?: (props: BaseIconProps<string>) => React.ReactElement;
  /** Valgfri ekstra klasse(r) */
  className?: string;
  /** Valgfri boolsk verdi som bestemmer om det padding skal fjernes rundt innholdet i modalen */
  noContentPadding?: boolean;
  /** Callback for handlingsknappen */
  onConfirm?: () => void;
  /** Callback for avbrytknappen */
  onClose?: () => void;
  /** Valgfri boolsk verdi for om modalen skal være åpen ved default */
  startOpen?: boolean;
  /** Valgfri boolsk verdi for om modalen skulle kunne tas bort med "esc" eller Xen oppe i høyre hjørne */
  confirmOnly?: boolean;
}

/**
 * Figma lenke:
 * https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=36307-7094&node-type=section&m=dev
 *
 * Retningslinjer for Modal
 *
 * Disse to komponentene er et utgangspunkt for de vanligste typene modal til bruk i løsningene til Fdir.
 * Det kan gjerne skje at det er behov for en litt annen type modal, bruk da helst de fundamentale elementene
 * i disse som utgangspunkt. De fundamentale elementene er toppen og knappestrukturen.
 * Størrelse og innhold kan variere skulle det være behov.
 *
 * Forskjellen på de to eksemplene er i knappestruktur. Det ene har et ‘Avbryt’-valg mens den andre bare
 * har et kryss oppe til høyre, for lukking av modalen. ‘Avbryt’ er aktuelt dersom det bør være tydelig at
 * du avbryter en handling eller prosess. Modaler med bare et kryss oppe til høyre har i tillegg en knapp for
 * å erkjenne innholdet i modalen. Denne typen kan med fordel også kunne lukkes ved å trukke ‘Esc’ på tastaturet.
 *
 * Det er viktig at det ikke presenteres både et kryss oppe til høyre og en knapp for å avbryte,
 * da oppstår det forvirring rundt om disse to handlingene har samme resultat.
 *
 * Alt innhold bak blir dekket av 40% transparent bakgrunn i Dark Blue.
 *
 * Modalen blir automatisk rendret i body-elementet på siden og kan derfor plasseres der i koden det gir mest mening.
 *
 */

export const Modal: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<ModalProps> & React.RefAttributes<ModalHandles>
> = forwardRef(
  (
    {
      children,
      title,
      confirmLabel,
      disableConfirmButton = false,
      cancelLabel,
      dangerousAction = false,
      icon,
      noContentPadding = false,
      onConfirm,
      onClose,
      startOpen = false,
      confirmOnly = false,
      className,
    }: ModalProps,
    ref,
  ) => {
    const isClient = useIsClient();

    const dialogRef = useRef<HTMLDialogElement>(null);
    const contentRef = useRef<HTMLElement>(null);

    const [showBottomGradient, setShowBottomGradient] = useState(false);
    const [showTopGradient, setShowTopGradient] = useState(false);
    const [showBottomBorder, setShowBottomBorder] = useState(false);

    useEffect(() => {
      const dialogElement = dialogRef.current;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape" && confirmOnly) {
          event.preventDefault();
        }
      };

      if (dialogElement) {
        dialogElement.addEventListener("keydown", handleKeyDown);
      }

      return () => {
        if (dialogElement) {
          dialogElement.removeEventListener("keydown", handleKeyDown);
        }
      };
    }, [isClient, confirmOnly]);

    const updateScrollState = () => {
      const contentElement = contentRef.current;

      if (!contentElement) {
        return;
      }

      const notScrolledDown =
        contentElement.scrollTop < contentElement.scrollHeight - contentElement.clientHeight;

      setShowTopGradient(contentElement.scrollTop > 0);
      setShowBottomGradient(notScrolledDown);

      if (notScrolledDown) {
        setShowBottomBorder(true);
      }
    };

    const close = () => {
      onClose?.();
      dialogRef.current?.close();
    };

    useImperativeHandle(ref, () => ({
      showModal: () => {
        dialogRef.current?.showModal();
        dialogRef.current?.focus();
        updateScrollState();
      },
      close: () => {
        dialogRef.current?.close();
      },
      scrollTo: (x: number, y: number) => {
        contentRef.current?.scrollTo(x, y);
      },
    }));

    useEffect(() => {
      const dialog = dialogRef.current;

      if (isClient && startOpen && dialog && !dialog.open) {
        dialog.showModal();
        updateScrollState();
      }
    }, [isClient, startOpen]);

    useLayoutEffect(() => {
      const content = contentRef.current;

      const handleScroll = () => {
        updateScrollState();
      };

      if (window.innerWidth > 768) {
        content?.addEventListener("scroll", handleScroll, true);
        handleScroll();
      }

      const handleResize = () => {
        handleScroll();
      };

      window.addEventListener("resize", handleResize);

      return () => {
        content?.removeEventListener("scroll", handleScroll, true);
        window.removeEventListener("resize", handleResize);
      };
    }, [isClient]);

    let bottomGradientElement;

    if (showBottomGradient || showBottomBorder) {
      bottomGradientElement = (
        <div
          className={clsx("fdir-modal__bottom-separator", {
            "fdir-modal__bottom-separator--gradient": showBottomGradient,
            "fdir-modal__bottom-separator--border": showBottomBorder,
          })}
        />
      );
    }

    if (!isClient) {
      return null;
    }

    return createPortal(
      <dialog
        className={clsx(className, "fdir-modal")}
        ref={dialogRef}
        tabIndex={-1}
        onClose={onClose}
      >
        <div className="fdir-modal__layout-wrapper">
          <header className="fdir-modal__header">
            <Typography
              tag="h2"
              variant="h4"
              marginAfter="none"
              marginBefore="none"
              className="fdir-modal__header__title"
            >
              {icon && (
                <span className="fdir-modal__header__title--icon">
                  <IconWrapper source={icon} />
                </span>
              )}
              {title}
            </Typography>
            {!cancelLabel && !confirmOnly && (
              <button
                className="fdir-modal__header--close-button"
                onClick={close}
                aria-label="Lukk"
              >
                <IconWrapper source={Cancel} />
              </button>
            )}
            {showTopGradient && <div className="fdir-modal__header--gradient" />}
          </header>
          <main
            ref={contentRef}
            tabIndex={0}
            className={clsx("fdir-modal__content", {
              "fdir-modal__content--padding": !noContentPadding,
            })}
          >
            {children}
          </main>
          <footer className="fdir-modal__buttons">
            {bottomGradientElement}
            <CallToActionButtonV1
              disabled={disableConfirmButton}
              variant={`${dangerousAction ? "danger" : "secondary"}`}
              label={confirmLabel}
              onClick={onConfirm}
            />
            {cancelLabel && (
              <ButtonV1
                className="fdir-modal__buttons__cancel"
                label={cancelLabel}
                onClick={close}
              />
            )}
          </footer>
        </div>
      </dialog>,
      document.body,
    );
  },
);
