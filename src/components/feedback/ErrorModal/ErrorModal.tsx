import { forwardRef } from "react";

import { Attention } from "@fdir-react/components/assets/icons/base";

import type { ModalHandles } from "../Modal/Modal.tsx";

import { Modal } from "../Modal/Modal.tsx";

export type ErrorModalHandles = ModalHandles;

const resolveLocale = (locale: string): "nb" | "nn" => (locale === "nn" ? "nn" : "nb");

const defaultErrorModalContent = {
  nb: {
    primaryLabel: "Prøv på nytt",
    close: "Lukk",
    title: "Noe gikk galt",
    bodyBefore: "Det oppstod en teknisk feil. Prøv igjen om litt.",
    contact: "Kontakt oss",
    bodyAfter: "hvis du fortsatt har problemer.",
  },
  nn: {
    primaryLabel: "Prøv på nytt",
    close: "Lukk",
    title: "Noko gjekk gale",
    bodyBefore: "Det oppstod ein teknisk feil. Prøv igjen om litt.",
    contact: "Kontakt oss",
    bodyAfter: "viss du framleis har problem.",
  },
};

export type ErrorModalProps = {
  /** Språk for feilmeldingen. */
  locale?: string;
  /** Callback for handlingsknappen. */
  onReSubmit: () => void;
  /** Lenke til kontaktside. Kan overstyres. */
  contactHref?: string;
};

export const ErrorModal = forwardRef<ErrorModalHandles, ErrorModalProps>(
  (
    {
      locale = "nb",
      onReSubmit,
      contactHref = "https://dialog.fiskeridir.acossky.no/dialogue/FD-98",
    },
    ref,
  ) => {
    const content = defaultErrorModalContent[resolveLocale(locale)];
    return (
      <Modal
        ref={ref}
        title={content.title}
        confirmLabel={content.primaryLabel}
        onConfirm={onReSubmit}
        cancelLabel={content.close}
        confirmOnly={false}
        icon={Attention}
        className="fdir-error-modal"
      >
        <p>
          {content.bodyBefore}{" "}
          <a href={contactHref} target="_blank" rel="noopener noreferrer">
            {content.contact}
          </a>{" "}
          {content.bodyAfter}
        </p>
      </Modal>
    );
  },
);
