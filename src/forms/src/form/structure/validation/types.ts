import type { InputSchemaOption } from "..";

interface ValidationProps {
  message: string;
  values?: Record<string, string>;
  required?: boolean;
  emptyFieldMessage?: string;
}

interface RegexValidationProps extends ValidationProps {
  regex: RegExp;
}

interface StringValidationProps extends ValidationProps {
  options?: string[];
}

interface FileNotUploadingValidatorProps extends ValidationProps {
  uploading: boolean;
}

interface FileUploadValidationProps extends ValidationProps {
  allowedFileTypes?: string[];
  onlyOneFile?: boolean;
  required?: boolean;
  progress?: FileNotUploadingValidatorProps;
  maxNumFiles?: number;
}

interface EmailValidationProps extends ValidationProps {
  minNumEmails: number;
  maxNumEmails: number;
}

interface NumberValidationProps extends ValidationProps {
  disableDecimals?: boolean;
  min?: number;
  max?: number;
}

interface DateValidatorProps extends ValidationProps {
  min?: Date;
  max?: Date;
}

type DatePickerValidationProps = ValidationProps;

interface StringLengthValidationProps extends ValidationProps {
  min: number;
  max: number;
}

interface RadioValidationProps extends ValidationProps {
  options: InputSchemaOption[];
}

interface CheckboxValidationProps extends ValidationProps {
  invert?: boolean;
}

interface ValidationResultSchema {
  errorMessage: string;
  validated: boolean;
  error: boolean;
  displayValidation: boolean;
}

export type {
  ValidationProps,
  StringValidationProps,
  FileUploadValidationProps,
  FileNotUploadingValidatorProps,
  StringLengthValidationProps,
  RadioValidationProps,
  ValidationResultSchema,
  NumberValidationProps,
  CheckboxValidationProps,
  EmailValidationProps,
  DatePickerValidationProps,
  DateValidatorProps,
  RegexValidationProps,
};
