import React, { useEffect, useState } from "react";

import type { ModalHandles } from "@fdir-react/components/feedback";

import { Modal } from "@fdir-react/components/feedback";
import { TextField } from "@fdir-react/components/inputs";

type Props = {
  refObject: React.RefObject<ModalHandles | null>;
  value: string;
  setValue: (val: string) => void;
  close: () => void;
  title?: string;
};

export const FormSummaryPageFeedbackModal = ({
  refObject,
  value,
  setValue,
  close,
  title,
}: Props) => {
  const [tmpVal, setTmpVal] = useState(value);

  useEffect(() => {
    setTmpVal(value ?? "");
  }, [value]);

  return (
    <Modal
      title={title ?? "Merknad om mangler"}
      ref={refObject}
      confirmLabel="Lagre merknad"
      onConfirm={() => {
        setValue(tmpVal);
        close();
      }}
      onClose={close}
    >
      <TextField
        label={title ?? "Merknad til søker"}
        value={tmpVal}
        onChange={(e) => setTmpVal(e.target.value)}
        maxCharacters={9000}
        multiline
      />
    </Modal>
  );
};
