import type { ReactNode, FocusEventHandler } from "react";
import { useState, useEffect } from "react";

import type { Form, FormSchema } from "@fdir-react/forms/src";
import type { AxiosResponse } from "axios";

import { type FileListTexts, FormFilesList, type FileUploadProgress } from "../FormFileList";
import {
  type FileUploadTexts,
  FormFileUpload,
  type FileReference,
  type FormFileUploadBaseProps,
} from "../FormFileUpload";

type PrunedFormFileUploadBaseProps = Omit<FormFileUploadBaseProps, "showFileNames">;

export interface FormFileUploadWithListProps extends PrunedFormFileUploadBaseProps {
  form: Form | FormSchema;
  getFileDownloadUrl?: (file: FileReference) => string;
  deleteFile?: (fileToDelete: FileReference, allFiles: FileReference[]) => FileReference[];
  deleteWithoutConfirmation?: boolean;
  multiple?: boolean;
  updateState: (key: string, value: FileReference[]) => void;
  filesData?: FileReference[];
  validationErrorMessage?: string;
  getAnchorElement?: (file: FileReference, summary?: boolean) => ReactNode;
  onProgressUpdate?: (progress: Record<string, FileUploadProgress>) => void;
  existingProgress?: Record<string, FileUploadProgress>;
  fileListTexts?: FileListTexts;
  fileUploadTexts?: FileUploadTexts;
  completedProgressesDependOnFilesData?: boolean;
}

/**
 * Denne komponenten viser opplastede filer i en FormFilesList;
 * Ved vellykket opplasting fjernes filene fra filvelger-komponenten og finnes kun i fil-listen.
 *
 * Filopplasteren viser feilmeldinger i en egen modal. Feilene fjernes når modalen lukkes.
 *
 * Figma-lenke:
 * https://www.figma.com/design/HPZsR4XFiFoVdJZw9NL3PKxo/Fdir.-Designsystem?node-id=35996-2660&t=SioS7KjF7LhbDmDn-4
 */
export const FormFileUploadWithList = (props: FormFileUploadWithListProps) => {
  const [progress, setProgress] = useState<Record<string, FileUploadProgress>>(
    props.existingProgress ?? {},
  );

  const [hasInteracted, setHasInteracted] = useState(false);
  const { filesData, validationErrorMessage } = props;

  useEffect(() => {
    if (!props.completedProgressesDependOnFilesData || !filesData) {
      return;
    }
    setProgress((prev) => {
      const newVal = { ...prev };
      const keysToDelete = Object.entries(prev)
        .filter(
          ([, value]) => !(!value.completed || filesData.some((f) => f.versionId === value.fileId)),
        )
        .map(([key]) => key);
      keysToDelete.forEach((key) => {
        delete newVal[key];
      });
      return newVal;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filesData]);

  useEffect(() => {
    if (props.onProgressUpdate) {
      props.onProgressUpdate(progress);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  const deleteProgress = (uploadId: string) => {
    setProgress((prevVal) => {
      const newVal = { ...prevVal };
      const keyOfFileWithMatchingFileId = Object.values(prevVal).find(
        (p) => p.fileId === uploadId,
      )?.uploadId;
      if (keyOfFileWithMatchingFileId) {
        delete newVal[keyOfFileWithMatchingFileId];
      }
      delete newVal[uploadId];
      return newVal;
    });
  };

  // Wait for the user to finish interacting with file picker before showing potential validation errors

  const blurHandler: FocusEventHandler<HTMLInputElement> = (e) => {
    if (!hasInteracted) {
      e.preventDefault();
    }
    setHasInteracted(true);
  };

  const onClickHandler = () => {
    if (hasInteracted) {
      setHasInteracted(false);
    }
  };

  const hasFilesToShow = filesData && filesData.length > 0;
  const hasProgressToShow = Object.keys(progress).length > 0;
  return (
    <div className="formFileUploadWithList">
      <FormFileUpload
        {...props}
        onUploadSuccess={(file: FileReference, reference: AxiosResponse) => {
          if (!props.multiple) {
            setProgress((prev) => {
              const newProgressMap = { ...prev };
              Object.entries(prev).forEach(([k, v]) => {
                if (v.fileId && v.fileId !== file.versionId) {
                  delete newProgressMap[k];
                }
              });
              return newProgressMap;
            });
          }
          props.onUploadSuccess?.(file, reference);
        }}
        showFileNames={false}
        updateUploadProgress={(id: string, change?: FileUploadProgress) => {
          setProgress((oldProgressMap) => {
            const newProgressMap = { ...oldProgressMap };
            if (!change) {
              delete newProgressMap[id];
            } else {
              newProgressMap[id] = { ...newProgressMap[id], ...change };
            }
            return newProgressMap;
          });
        }}
        onBlur={blurHandler}
        onClick={onClickHandler}
        validationError={validationErrorMessage}
        customText={props.fileUploadTexts}
        progress={progress}
      />
      {(hasFilesToShow || hasProgressToShow) && (
        <>
          <br />
          <FormFilesList
            {...props}
            progress={progress}
            deleteProgress={deleteProgress}
            customText={props.fileListTexts}
          />
        </>
      )}
    </div>
  );
};
