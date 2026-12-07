import type { Dispatch, SetStateAction } from "react";

import type { FileReference } from "@fdir-react/index";
import type { AxiosResponse } from "axios";

import { FormFileUploadWithList } from "@fdir-react/index";

import type { FormSchema } from "../../../structure";
import type { Form } from "../../../structure/form";

import { getElementId } from "../../../../utils/objectUtils";

interface FileUploadInputProps {
  fileUploadPath?: string;
  fileUploadSuccessHandler?: (files: File[], response: AxiosResponse) => FileReference;
  getFileDownloadUrl?: (file: unknown) => string;
  getFileName?: (file: unknown) => string;
  deleteFile?: (fileToDelete: FileReference, allFiles: FileReference[]) => FileReference[];
  deleteWithoutConfirmation?: boolean;
  multiple?: boolean;
  removeFromFileName?: string[]; // array of strings that will be removed from file names
  [key: string]: unknown;
}

interface FileUploadProps {
  form: Form | FormSchema;
  inputProps: FileUploadInputProps;
  required?: boolean;
  name: string;
  label: string;
  files: FileReference[];
  setFiles: Dispatch<SetStateAction<FileReference[]>>;
  validationError?: boolean;
  validationErrorMessage?: string;
}

const FileUpload = ({
  form,
  name,
  label,
  validationError,
  validationErrorMessage,
  inputProps,
  setFiles,
  files,
}: FileUploadProps): React.JSX.Element => {
  const { fileUploadSuccessHandler, fileUploadPath, multiple } = inputProps;

  const onSuccess = (file: FileReference) => {
    if (multiple) {
      setFiles((old) => [...old, file]);
    } else {
      setFiles([file]);
    }
  };

  return (
    <FormFileUploadWithList
      form={form}
      id={getElementId("file-upload", name)}
      label={label}
      name={name}
      fileUploadPath={fileUploadPath ?? ""}
      onUploadSuccess={onSuccess}
      fileUploadSuccessHandler={fileUploadSuccessHandler}
      filesData={files}
      updateState={(_, value: FileReference[]) => {
        setFiles(value);
      }}
      validationErrorMessage={
        validationError && validationErrorMessage ? validationErrorMessage : undefined
      }
      {...inputProps}
    />
  );
};

export default FileUpload;
