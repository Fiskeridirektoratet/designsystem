import type { Struct } from "superstruct";

import { array, refine } from "superstruct";

import type { FileNotUploadingValidatorProps, FileUploadValidationProps } from "./types";

const FileNotUploadingValidator = (
  props: FileNotUploadingValidatorProps,
): Struct<Array<unknown>, undefined> | undefined => {
  const { message, uploading } = props;
  if (uploading) {
    return refine(array(), "FileNotUploadingValidator", () => message);
  }

  return undefined;
};

/**
 * Assert the state of a file upload.
 * Optionally allow only one file.
 * Can be optional.
 * Optionally fails validation with custom message based on progress prop.
 * @returns
 * @param props
 */
const FileUploadedValidator = (
  props: FileUploadValidationProps,
): Struct<Array<unknown>, undefined> => {
  const { message, onlyOneFile, allowedFileTypes, required = true, progress, maxNumFiles } = props;
  const fileNotUploadingValidator = progress && FileNotUploadingValidator(progress);
  if (fileNotUploadingValidator) {
    return fileNotUploadingValidator;
  }
  return refine(array(), "FileUploadedValidator", (value: Array<unknown>): boolean | string => {
    const fileRefs = value ?? [];
    if (allowedFileTypes) {
      const fileWithInvalidTypeExists = fileRefs.some((fileRef) => {
        const fileName = (fileRef as { originalname?: string }).originalname;
        if (!fileName) {
          return false;
        }
        return !allowedFileTypes.some((aft) => fileName.toLowerCase().endsWith(aft.toLowerCase()));
      });

      if (fileWithInvalidTypeExists) {
        return message;
      }
    }

    if (onlyOneFile && fileRefs.length > 1) {
      return message;
    }

    if (required && fileRefs.length === 0) {
      return message;
    }

    if (maxNumFiles && fileRefs.length > maxNumFiles) {
      return message;
    }

    return true;
  });
};

export { FileNotUploadingValidator, FileUploadedValidator };
