import type { ChangeEvent, FocusEventHandler, ReactElement } from "react";
import { useEffect, useRef, useState } from "react";

import type {
  FileUploadError,
  FileUploadErrorModalText,
} from "@fdir-react/components/inputs/FormFileUpload/FormFileUpload/FileUploadErrorModal";
import type { Form, FormSchema } from "@fdir-react/forms/src";
import type { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";

import { IconWrapper } from "@fdir-react/components/assets";
import { Typography } from "@fdir-react/components/data-presentation";
import { FileUploadErrorModal } from "@fdir-react/components/inputs/FormFileUpload/FormFileUpload/FileUploadErrorModal";
import { formatMessage } from "@fdir-react/forms/src/utils/i18n";
import { fileExtensionCheck, mimeTypeCheck } from "@fdir-react/helpers/fileTypeUtils";
import { UploadFile } from "@fdir-react/icons";
import axios from "axios";
import clsx from "clsx";
import { isEmpty } from "lodash-es";

import type { FileUploadProgress } from "../FormFileList";

import { HelperText } from "../../../guidance/HelperText/HelperText";

interface Headers {
  csrfToken?: string | (() => string); // need to be able to call function after _document_ is defined. Specifically for fdir-forms
  [key: string]: unknown;
}

export interface FileReference {
  originalname: string;
  versionId: string;
  size?: number;
}

export interface FileUploadTexts {
  genericError?: string;
  largeFile?: string;
  formatNotSupported?: string;
  longFileName?: string;
  uploadLabel?: string;
}

export interface FormFileUploadBaseProps {
  id: string;
  /** Nøkkelen for dette datafeltet i form-data */
  name: string;
  /** Merkelapp som vises over input komponenten */
  label: string;
  /** Adressen til filopplastingsendepunktet */
  fileUploadPath: string;
  /** Valgfri boolsk verdi som bestemmer om komponenten skal være deaktivert */
  disabled?: boolean;
  /** Største tillatte filstørrelse. Filer større enn dette vil resultere i en feilmelding, og ikke lastes opp. */
  maxFileSize?: number;
  /** Største tillatte lengde på filnavn. Filer med navn lengre enn dette vil resultere i en feilmelding, og ikke lastes opp. */
  maxNameLength?: number;
  /** Valgfri boolsk verdi som bestemmer om det skal kunne lastes opp flere filer. Hvis denne er sann, kan det laster opp flere filer i slengen. */
  multiple?: boolean;
  /** Tillatte filtyper. Hvis denne egenskapen er utfyllt vil kun filer hvis type er en av de spesifiserte.
   * Tillate filtyper kan representeres ved fil-ending (f.eks. ".pdf") eller mime-type (f.eks. "application/pdf").* */
  fileSpecifiers?: string;
  /** Ulovlige sub-strenger som skal fjernes fra filnavn. Denne er i bruk for f.eks. "/", som kan lage krøll i filsystemer.
   * Fjerning av ulovlige sub-strenger gjøres i stillhet uten noen tilbakemelding. */
  removeFromFileName?: string[];
  /** Valgfri boolsk verdi som bestemmer om navnet på valgte filer skal vises inni komponenten */
  showFileNames?: boolean;
  /** Valgfri boolsk verdi som bestemmer om valgte filer skal nullstilles ved vellykket opplasting */
  clearOnUploadSuccess?: boolean;
  /** Valgfri tekst som overstyrer hjelpeteksten inni opplastingsfeltet */
  uploadLabel?: string;
  /** Valgfri tekst som vises som feilmelding */
  validationError?: string;
  /** Valgfri funksjon som kalles ved vellykket opplasting */
  onUploadSuccess?: (file: FileReference, reference: AxiosResponse) => void;
  /** Valgfri funksjon som kalles når opplastingen har fremgang */
  updateUploadProgress?: (uploadId: string, progress?: FileUploadProgress) => void;
  /** Valgfri funksjon som kalles når opplastingen er mislykket */
  onUploadFailure?: (files: File[], response: AxiosError) => void;
  /** Valgfri funksjon som kalles når komponenten mister fokus */
  onBlur?: FocusEventHandler<HTMLInputElement>;
  /** Valgfri funksjon som kalles når komponenten trykkes på */
  onClick?: () => void;
  /** Valgfri funksjon for å konvertere respons fra opplastingsendepunktet til filreferanser.
   * Brukes når responsen avviker fra standard */
  fileUploadSuccessHandler?: (
    files: File[],
    response: AxiosResponse,
    fileSize?: number,
  ) => FileReference;
  /** Valgfrie http headers å legge til opplastingskallet */
  headers?: Headers;
  /** Valgfri funksjon for å overstyre standard opplastingsfunksjon */
  customUpload?: (
    formData: FormData,
    onUploadProgress: (progressEvent: ProgressEvent) => void,
    signal?: AbortSignal,
  ) => Promise<unknown>;
  /** Valgfri liste med filer som enten lastes opp eller har feilet */
  progress?: Record<string, FileUploadProgress>;
}

interface FormFileUploadProps extends FormFileUploadBaseProps {
  form: Form | FormSchema;
  clearOnUploadSuccess?: boolean;
  customText?: FileUploadTexts;
  customErrorModalText?: FileUploadErrorModalText;
}

export const formatFileSize = (fileSize: number | undefined): string => {
  if (!fileSize) {
    return "";
  }
  const safeSize = fileSize ?? 0;
  let unit = "B";
  let divider = 1;

  if (safeSize >= 1073742028) {
    unit = "GB";
    divider = 1073742028;
  } else if (safeSize >= 1048576) {
    unit = "MB";
    divider = 1048576;
  } else if (safeSize >= 1024) {
    unit = "KB";
    divider = 1024;
  }
  const unitSize = Math.round((safeSize / divider) * 100) / 100;
  return unitSize ? `${unitSize} ${unit}` : "-";
};

type FileWithId = File & {
  id: string;
};

export const FormFileUpload = ({
  form,
  id,
  name,
  label,
  fileUploadPath,
  disabled,
  maxFileSize,
  maxNameLength,
  multiple,
  fileSpecifiers,
  removeFromFileName,
  showFileNames = true,
  uploadLabel = multiple
    ? "Last opp, eller dra og slipp filer"
    : "Last opp, eller dra og slipp fil",
  clearOnUploadSuccess,
  updateUploadProgress,
  onUploadSuccess,
  onUploadFailure,
  fileUploadSuccessHandler,
  headers,
  customUpload,
  onBlur,
  onClick,
  validationError,
  customText,
  customErrorModalText,
  progress,
}: FormFileUploadProps): ReactElement => {
  const [selectedFiles, setSelectedFiles] = useState<FileWithId[]>([]);

  const [canUploadFiles, setCanUploadFiles] = useState(false);
  const [fileHover, setFileHover] = useState(false);
  const [fileUploadErrors, setFileUploadErrors] = useState<FileUploadError[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);

  const sanitizeFileName = (file: File): File => {
    if (!removeFromFileName || removeFromFileName.length === 0) {
      return file;
    }

    let sanitizedFile = file;
    removeFromFileName.forEach((c) => {
      if (sanitizedFile.name.includes(c)) {
        sanitizedFile = new File([sanitizedFile], sanitizedFile.name.replaceAll(c, ""), {
          type: file.type,
        });
      }
    });

    sanitizedFile = new File([sanitizedFile], sanitizedFile.name.replaceAll("...", "."), {
      type: file.type,
    });
    sanitizedFile = new File([sanitizedFile], sanitizedFile.name.replaceAll("..", "."), {
      type: file.type,
    });

    return sanitizedFile;
  };

  const addFileId = (file: File): FileWithId => {
    const fileWithId = file as FileWithId;
    fileWithId.id = `file-${Math.random()}`.replace("0.", "");
    return fileWithId;
  };

  const defaultText = {
    genericError: formatMessage(form, "Fdir.Files.Unsupported.GenericError"),
    largeFile: formatMessage(form, "Fdir.Files.Unsupported.largeFile"),
    formatNotSupported: formatMessage(form, "Fdir.Files.Unsupported.formatNotSupported"),
    longFileName: formatMessage(form, "Fdir.Files.Unsupported.longFileName"),
    uploadLabel,
  };

  const texts = { ...defaultText, ...customText };

  const clear = () => {
    setCanUploadFiles(false);
    setSelectedFiles([]);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    if ((event?.target?.files?.length ?? 0) === 0) {
      clear();
    } else {
      setCanUploadFiles(true);
      setSelectedFiles(
        Array.from(event.target.files as ArrayLike<File>)
          .map(sanitizeFileName)
          .map(addFileId),
      );
    }
    if (inputRef?.current) {
      inputRef.current.value = "";
    }
  };

  // split and sanitize list of allowed file types.
  // this should be able to handle both file extension style like ".jpg" and the proper format like "application/pdf",
  // as well as separation with comma and/or space
  const safeValidTypes = fileSpecifiers
    ? fileSpecifiers
        .split(" ")
        .flatMap((s) => s.split(","))
        .map((s) => s.replaceAll(" ", ""))
        .filter((s) => !!s)
    : [];

  const mimeTypeMatch = (filename: string, allowedType: string): boolean =>
    mimeTypeCheck(filename, allowedType);

  const extensionMatch = (filename: string, allowedType: string): boolean =>
    fileExtensionCheck(filename, allowedType);

  const fileHasValidType = (f: File): boolean =>
    safeValidTypes.some((vt) => {
      const match = vt.includes("/") ? mimeTypeMatch : extensionMatch;
      return match(f.name, vt);
    });

  const addFileErrorMessage = (uploadId: string, fileName: string, errorMessage: string) => {
    setFileUploadErrors((prev) => [...prev, { fileName, errorMessage }]);
    updateUploadProgress?.(uploadId);
  };

  const onUpload = () => {
    const uploadSuccess = (uploadId: string, fileSize: number) => (r: unknown) => {
      const res = r as AxiosResponse<unknown[], unknown>;
      if (clearOnUploadSuccess) {
        clear();
      }
      const fileRef = fileUploadSuccessHandler
        ? fileUploadSuccessHandler(selectedFiles, res, fileSize)
        : (res.data[0] as FileReference);

      if (updateUploadProgress) {
        updateUploadProgress(uploadId, {
          uploadId,
          percent: 100,
          completed: true,
          fileId: fileRef?.versionId,
        });
      }

      if (onUploadSuccess) {
        onUploadSuccess(fileRef, res);
      }
    };

    const uploadFail =
      (uploadId: string, fileName: string, selectedFileIndex?: number) => (r: unknown) => {
        const res = r as AxiosError;

        let errorDescription = "";
        if (res.response?.status && res.response?.statusText) {
          errorDescription = ` ${res.response.status} ${res.response.statusText}`;
        }
        addFileErrorMessage(uploadId, fileName, `${texts.genericError}: ${errorDescription}`);
        if (onUploadFailure) {
          onUploadFailure(selectedFiles, res);
        }
        if (selectedFileIndex !== undefined) {
          setSelectedFiles((prevState) => prevState.filter((_, i) => i !== selectedFileIndex));
        }
      };

    const unpackCsrfToken = (token: string | (() => string)): string => {
      if (typeof token === "string") {
        return token;
      }
      return token();
    };

    if (isEmpty(selectedFiles)) {
      uploadFail("No files", "No files");
      return;
    }

    const onUploadProgress =
      (uploadId: string, fileName: string) => (progressEvent: ProgressEvent) => {
        if (!updateUploadProgress) {
          return;
        }
        const percent = Math.min(99, (progressEvent.loaded / progressEvent.total) * 100);
        updateUploadProgress(uploadId, {
          uploadId,
          name: fileName,
          size: progressEvent.total,
          percent,
        });
      };

    const header: Headers = {
      ...headers,
      "Content-Type": "multipart/form-data",
    };
    // If we pass csrf as a prop, it should be as a function. Otherwise it could receive an outdated token.
    if (header.csrfToken) {
      header.csrfToken = unpackCsrfToken(header.csrfToken);
    }

    // deconstruct AbortController to keep the necessary context
    const getAbortController = () => {
      const controller = new AbortController();
      const abort = () => controller.abort();
      const signal = controller.signal;
      return { signal, abort };
    };

    const errorFileIndexes: number[] = [];

    let newFiles = [...selectedFiles];
    if (progress) {
      const progressFiles = Object.values(progress);
      newFiles = newFiles.filter((f) => !progressFiles.some((p) => p.uploadId === f.id));
    }

    newFiles.forEach((file, i) => {
      const uploadId = file.id;

      if (maxFileSize && maxFileSize < file.size) {
        addFileErrorMessage(
          uploadId,
          file.name,
          `${formatFileSize(file.size)} - ${texts.largeFile}`,
        );
        errorFileIndexes.push(i);
        return;
      }
      if (safeValidTypes.length > 0 && !fileHasValidType(file)) {
        addFileErrorMessage(uploadId, file.name, `${texts.formatNotSupported}`);
        errorFileIndexes.push(i);
        return;
      }

      if (maxNameLength && file.name.length > maxNameLength) {
        addFileErrorMessage(uploadId, file.name, `${texts.longFileName}`);
        errorFileIndexes.push(i);
        return;
      }

      const formData = new FormData();
      const { signal, abort } = getAbortController();
      header.signal = signal;
      if (updateUploadProgress) {
        updateUploadProgress(uploadId, {
          uploadId,
          name: file.name,
          size: file.size,
          percent: 0,
          abort,
        });
      }
      formData.append("file", file, file.name);
      if (customUpload) {
        customUpload(formData, onUploadProgress(uploadId, file.name), signal)
          .then(uploadSuccess(uploadId, file.size))
          .catch(uploadFail(uploadId, file.name, i));
      } else {
        header.onUploadProgress = onUploadProgress(uploadId, file.name);
        axios
          .post(fileUploadPath, formData, header as AxiosRequestConfig<FormData>)
          .then(uploadSuccess(uploadId, file.size))
          .catch(uploadFail(uploadId, file.name, i));
      }
    });
    if (errorFileIndexes.length > 0) {
      setSelectedFiles((prevState) => prevState.filter((_, i) => !errorFileIndexes.includes(i)));
    }
  };

  useEffect(() => {
    // will upload on post change, only if upload on change is enabled
    if (canUploadFiles) {
      onUpload();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFiles]);

  return (
    <div className={clsx("fdir-upload")}>
      <Typography
        className="fdir-text-label fdir-box__title"
        variant="label"
        tag="label"
        htmlFor={id}
      >
        {label}
      </Typography>
      <div
        className={clsx(
          "fdir-upload__input",
          { fileHover },
          { "fdir-upload__input-disabled": disabled },
          { "fdir-upload__input-error": !!validationError },
        )}
      >
        <div className={clsx("fdir-upload__input-container")}>
          <span className={clsx("fdir-upload__input-text-title")}>{texts.uploadLabel}</span>
          <div className="fdir-upload__icon">
            <IconWrapper source={UploadFile} />
          </div>
          {showFileNames && selectedFiles?.length > 0 ? (
            <div className={clsx("fdir-upload__input-filenames")}>
              {selectedFiles.map((file) => (
                <span key={file.name}>{file.name}</span>
              ))}
            </div>
          ) : (
            ""
          )}
          <input
            type="file"
            className={clsx("fdir-upload__input-file")}
            id={id}
            ref={inputRef}
            name={name}
            disabled={disabled}
            multiple={multiple}
            accept={fileSpecifiers}
            onChange={onChange}
            onDragEnter={() => setFileHover(true)}
            onDragLeave={() => setFileHover(false)}
            onDrop={() => setFileHover(false)}
            onBlur={onBlur}
            onClick={onClick}
          />
        </div>
      </div>
      {validationError && <HelperText text={validationError} isError />}
      <FileUploadErrorModal
        form={form}
        errors={fileUploadErrors}
        clear={() => setFileUploadErrors([])}
        customText={customErrorModalText}
      />
    </div>
  );
};
