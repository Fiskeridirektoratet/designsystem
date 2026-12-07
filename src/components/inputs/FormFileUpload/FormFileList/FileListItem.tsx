import { useRef, type ReactNode, type RefObject } from "react";

import type { ModalHandles } from "@fdir-react/components/feedback/Modal";

import { IconWrapper } from "@fdir-react/components/assets";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { Modal } from "@fdir-react/components/feedback/Modal";
import { HoverTooltipWrapper } from "@fdir-react/components/guidance";
import { Warning, CheckSmall, CancelSmall } from "@fdir-react/icons";
import clsx from "clsx";

import type { FileUploadProgress, FileListTexts } from "./FormFileList";

import { Typography } from "../../../data-presentation/Typography";
import { formatFileSize, type FileReference } from "../FormFileUpload";

type Props = {
  cancelTooltip: string;
  fileName?: string;
  fileDownloadUrl?: string;
  fileSize?: number;
  onDelete?: () => void;
  progress?: FileUploadProgress;
  deleteWithoutConfirmation?: boolean;
  innerRef?: RefObject<HTMLAnchorElement>;
  handleDownload?: () => void;
  file?: FileReference;
  getAnchorElement?: (file: FileReference) => ReactNode;
  customText?: FileListTexts;
};

export const FileListItem = ({
  cancelTooltip,
  fileName,
  fileDownloadUrl,
  fileSize,
  deleteWithoutConfirmation,
  onDelete,
  progress,
  innerRef,
  handleDownload,
  getAnchorElement,
  file,
  customText,
}: Props) => {
  const defaultText = {
    modalCancel: "Nei, avbryt",
    modalConfirm: "Ja, slett filen",
    modalTitle: "Slette fil?",
    modalText: "Vil du slette filen",
    progressDone: "Ferdig opplastet",
  };

  const texts = { ...defaultText, ...customText };

  const modalRef = useRef<ModalHandles | null>(null);
  const handleDeleteButton = () => {
    modalRef.current?.showModal();
  };
  const renderDeleteModal = () => (
    <Modal
      confirmLabel={texts.modalConfirm}
      cancelLabel={texts.modalCancel}
      title={texts.modalTitle}
      onConfirm={onDelete}
      dangerousAction
      icon={Warning}
      ref={modalRef}
    >
      <Typography tag="p" className="fdir-file-list-modal__content">
        {texts.modalText} <b>{fileName}</b>?
      </Typography>
    </Modal>
  );

  const renderDeleteButton = () => {
    let onDeleteClick = handleDeleteButton;
    let deleteButtonAriaLabel = "Fjern vedlegg";
    const uploadProgressIsOngoing = !!progress && !progress.completed;

    if (uploadProgressIsOngoing) {
      deleteButtonAriaLabel = "Avbryt opplasting";
      onDeleteClick = () => progress?.abort && progress.abort();
    }

    if (onDelete === undefined) {
      return null;
    }

    if (deleteWithoutConfirmation) {
      onDeleteClick = onDelete;
    }

    return (
      <HoverTooltipWrapper tooltipText={cancelTooltip}>
        <ButtonV1
          ariaProps={{ "aria-label": deleteButtonAriaLabel }}
          onClick={onDeleteClick}
          icon={CancelSmall}
        />
      </HoverTooltipWrapper>
    );
  };

  const renderFileNameElement = () => {
    if (getAnchorElement && file) {
      return getAnchorElement(file);
    }
    if (!fileDownloadUrl && !handleDownload) {
      return <span className="fdir-file-list-item__header-title">{fileName}</span>;
    }
    return (
      <a
        className="fdir-file-list-item__header-title"
        href={fileDownloadUrl}
        download={fileName}
        ref={innerRef}
        onClick={handleDownload}
      >
        {fileName}
      </a>
    );
  };

  const renderProgressInfo = () => {
    const size = formatFileSize(fileSize);
    return (
      <div className="fdir-file-list-item-progress">
        <div className="fdir-file-list-item-progress-done-displacer" />
        <p className="fdir-file-list-item-progress-done-msg">{texts.progressDone}</p>
        <div className="fdir-file-list-item-progress-size">
          <div className="fdir-file-list-item-progress-size-spacer" />
          <p>{size}</p>
        </div>
        <div className="fdir-file-list-item-progress-bar">
          <div style={{ width: `${progress?.percent ?? 0}%` }} />
        </div>
        <div className="fdir-file-list-item-progress-done-check">
          <IconWrapper source={CheckSmall} />
        </div>
      </div>
    );
  };

  return (
    <div
      className={clsx("fdir-file-list-item", {
        deletable: onDelete || (progress && !progress.completed),
        completed: file || (progress && progress.completed),
      })}
    >
      <div className="fdir-file-list-item__header">
        {renderFileNameElement()}
        {renderDeleteButton()}
        {renderDeleteModal()}
      </div>
      {renderProgressInfo()}
    </div>
  );
};
