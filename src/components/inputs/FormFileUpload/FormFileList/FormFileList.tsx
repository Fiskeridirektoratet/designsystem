import type { ReactNode } from "react";

import type { FileReference } from "../FormFileUpload";

import { FileListItem } from "./FileListItem";

export interface FileUploadProgress {
  uploadId: string;
  name?: string;
  percent?: number;
  size?: number;
  completed?: boolean;
  abort?: () => void;
  fileId?: string;
}

export interface FileListTexts {
  modalCancel?: string;
  modalConfirm?: string;
  modalTitle?: string;
  modalText?: string;
  progressDone?: string;
}

export interface FileListProps {
  /** Funksjon for å skaffe nedlastings-url fra en filreferanse. Erstatter standard oppførsel. */
  getFileDownloadUrl?: (file: FileReference) => string;
  /** Funksjon for å slette en fil. */
  deleteFile?: (fileToDelete: FileReference, allFiles: FileReference[]) => FileReference[];
  /** Boolsk verdi som bestemmer om filer skal slettes uten å vise bekreftelsesmodal */
  deleteWithoutConfirmation?: boolean;
  /** Nøkkelen for dette datafeltet i form-data */
  name: string;
  /** Callback funksjon som kalles ved sletting */
  updateState: (key: string, value: FileReference[]) => void;
  /** Filene som skal vises i listen */
  filesData?: FileReference[];
  /** Funksjon for å generere et custom lenke element fra en filreferanse */
  getAnchorElement?: (file: FileReference) => ReactNode;
  /** Liste over fremgang på filer under opplasting */
  progress?: Record<string, FileUploadProgress>;
  /** Callback funksjon for avbryte opplastingen av en fil */
  deleteProgress?: (fileId: string) => void;
  /** Objekt for å overstyre standard tekst i bekreftelsesmodal */
  customText?: FileListTexts;
}

interface UploadProgressWithOptionalFileRef {
  progress: FileUploadProgress;
  fileRef?: FileReference;
}

/**
 * Komponent for å liste ut opplastede filer.
 *
 * Den er laget for å brukes sammen med FormFileUpload, som i FormFileUploadWithList komponenten.
 */

export const FormFilesList = (props: FileListProps) => {
  const {
    filesData = [],
    getFileDownloadUrl,
    deleteFile,
    deleteWithoutConfirmation,
    getAnchorElement,
    deleteProgress,
    customText,
  } = props;

  const defaultDeleteFile = (fileToDelete: FileReference, allFiles: FileReference[]) =>
    allFiles.filter((f) => f.versionId !== fileToDelete.versionId);

  const onDelete = (file: FileReference) => {
    const newFiles = (deleteFile ?? defaultDeleteFile)(file, filesData);
    props.updateState(props.name, newFiles);
  };

  let fileRefsWithoutCorrespondingProgresses = [...filesData];

  const progresses = Object.values(props.progress || {});

  const getFileRefById = (id: string | undefined) =>
    id ? fileRefsWithoutCorrespondingProgresses.find((fr) => fr.versionId === id) : undefined;

  const removeFileRefById = (id: string | undefined) => {
    if (!id) {
      return;
    }
    fileRefsWithoutCorrespondingProgresses = fileRefsWithoutCorrespondingProgresses.filter(
      (fr) => fr.versionId !== id,
    );
  };

  const progressWithOptionalFileRefs: UploadProgressWithOptionalFileRef[] = progresses.map(
    (progress) => {
      if (!progress.completed) {
        return { progress };
      }
      const fileRef = getFileRefById(progress.fileId);
      if (fileRef) {
        removeFileRefById(progress.fileId);
      }
      return { progress, fileRef };
    },
  );

  return (
    <div className="fdir-file-list">
      {fileRefsWithoutCorrespondingProgresses.map((file: FileReference, i: number) => {
        const fileName = file.originalname;
        const fileDownloadUrl = getFileDownloadUrl ? getFileDownloadUrl(file) : "";
        return (
          <FileListItem
            key={`${i},${fileName},${file.versionId}`}
            fileName={fileName}
            fileDownloadUrl={fileDownloadUrl}
            fileSize={file.size}
            onDelete={deleteFile ? () => onDelete(file) : undefined}
            deleteWithoutConfirmation={deleteWithoutConfirmation}
            getAnchorElement={getAnchorElement}
            file={file}
            customText={customText}
            cancelTooltip="Fjern vedlegg"
          />
        );
      })}
      {progressWithOptionalFileRefs.map(({ progress, fileRef }, i) => {
        const fileName = progress.name ?? "";
        const fileDownloadUrl =
          fileRef && getFileDownloadUrl ? getFileDownloadUrl(fileRef) : undefined;
        let cancelTooltip = "Fjern vedlegg";

        let onDeleteCallback;
        if (fileRef) {
          onDeleteCallback = () => {
            deleteProgress?.(progress.fileId || "");
            onDelete(fileRef);
          };
        } else {
          onDeleteCallback = progress.abort;
          cancelTooltip = "Avbryt opplasting";
        }
        return (
          <FileListItem
            key={`progress,${i},${fileName},${progress.uploadId ?? progress.fileId}`}
            fileName={fileName}
            fileSize={progress.size}
            fileDownloadUrl={fileDownloadUrl}
            onDelete={onDeleteCallback}
            deleteWithoutConfirmation={deleteWithoutConfirmation}
            getAnchorElement={getAnchorElement}
            file={fileRef}
            progress={progress}
            customText={customText}
            cancelTooltip={cancelTooltip}
          />
        );
      })}
    </div>
  );
};
