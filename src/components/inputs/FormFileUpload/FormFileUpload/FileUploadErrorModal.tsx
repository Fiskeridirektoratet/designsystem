import React, { useEffect } from "react";

import type { ModalHandles } from "@fdir-react/components/feedback";
import type { Form, FormSchema } from "@fdir-react/forms/src";

import { IconWrapper } from "@fdir-react/components/assets";
import { AttentionSmall } from "@fdir-react/components/assets/icons/base";
import { Modal } from "@fdir-react/components/feedback";
import { HelpTextBox } from "@fdir-react/components/guidance";
import { formatMessage } from "@fdir-react/forms/src";

export type FileUploadErrorModalText = {
  title?: string;
  description?: string;
};

export type FileUploadError = {
  fileName: string;
  errorMessage: string;
};

type Props = {
  form: Form | FormSchema;
  errors: FileUploadError[];
  clear: () => void;
  customText?: FileUploadErrorModalText;
};

export const FileUploadErrorModal = ({ form, errors, clear, customText = {} }: Props) => {
  const ref = React.useRef<ModalHandles>(null);

  const defaultText = {
    title: formatMessage(form, "Fdir.Files.Unsupported.Header"),
    description: formatMessage(form, "Fdir.Files.Unsupported.Description"),
  };

  const text = { ...defaultText, ...customText };

  const handleConfirm = () => {
    ref.current?.close();
  };

  useEffect(() => {
    if (errors.length > 0) {
      ref.current?.showModal();
    }
  }, [errors]);

  const renderError = ({ fileName, errorMessage }: FileUploadError) => (
    <div key={fileName} className="fdir-file-list-item error">
      <div className="fdir-file-list-item__header">
        <span className="fdir-file-list-item__header-title">{fileName}</span>
      </div>
      <div className="fdir-file-list-item-progress">
        {errorMessage} <IconWrapper source={AttentionSmall} />
      </div>
    </div>
  );

  return (
    <Modal ref={ref} onConfirm={handleConfirm} title={text.title} confirmLabel="OK" onClose={clear}>
      <div
        style={{
          fontFamily: "IBM Plex Sans", // this seems to be needed in storybook.
        }}
      >
        <div style={{ marginBottom: "1rem" }}>
          <HelpTextBox text={text.description} />
        </div>
        {errors.map(renderError)}
      </div>
    </Modal>
  );
};
