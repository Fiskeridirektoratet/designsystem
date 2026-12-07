import React from "react";

import type { ModalHandles } from "@fdir-react/components/feedback";

import { Modal } from "@fdir-react/components/feedback";

import { Summary } from "../../Summary";

type Props = {
  refObject: React.RefObject<ModalHandles | null>;
  value: string;
  setValue: (val: string) => void;
  close: () => void;
};

export const FormSummaryDeletePageFeedbackModal = ({
  refObject,
  value,
  setValue,
  close,
}: Props) => (
  <Modal
    title="Slette tilbakemelding?"
    ref={refObject}
    confirmLabel="Slett merknad"
    onConfirm={() => {
      setValue("");
      close();
    }}
    onClose={close}
  >
    <Summary
      title="Søknaden gjelder"
      rows={[
        <span
          key={`${value}`}
          style={{
            padding: "1rem",
          }}
        >
          {value}
        </span>,
      ]}
    />
  </Modal>
);
