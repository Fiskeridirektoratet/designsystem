import "../../styles/main.scss";
import type { SummarySectionProps } from "./form/sections/types";
import type SectionProps from "./form/sections/types";
import type { ShowOnSummary } from "./form/structure";

import FormView from "./form/Form";
import ModalForm from "./form/ModalForm";
import Page from "./form/Page";
import CheckboxSection from "./form/sections/input/Checkbox/CheckboxSection";
import CheckboxGroupSection from "./form/sections/input/CheckboxGroup/CheckboxGroupSection";
import DateSection from "./form/sections/input/Date/DateSection";
import DigitsSection from "./form/sections/input/Digits/DigitsSection";
import DropdownSection from "./form/sections/input/Dropdown/DropdownSection";
import FileUploadSection from "./form/sections/input/FileUpload/FileUploadSection";
import IntegerSection from "./form/sections/input/Integer/IntegerSection";
import NumberSection from "./form/sections/input/number/NumberSection";
import RadioGroupSection from "./form/sections/input/Radio/RadioGroupSection";
import SelectOneSection from "./form/sections/input/SelectOne/SelectOneSection";
import TextSection from "./form/sections/input/Text/TextSection";
import TextAreaSection from "./form/sections/input/TextArea/TextAreaSection";
import TimePickerSection from "./form/sections/input/Time/TimePickerElement";
import BlockHeader from "./form/sections/layout/BlockHeader/BlockHeaderElement";
import SingleColumnForm from "./form/SingleColumnForm";
import TranslationProvider from "./form/TranslationProvider";
import TwoColumnForm from "./form/TwoColumnForm";
import TwoColumnReadOnly from "./form/TwoColumnReadOnly";
import { useSectionHelpers } from "./hooks/useSectionHelpers";

export type { NavigationProps } from "./form/Form";
export {
  Page,
  FormView,
  ModalForm,
  TwoColumnForm,
  TwoColumnReadOnly,
  SingleColumnForm,
  TranslationProvider,
  useSectionHelpers,
  SelectOneSection,
  CheckboxGroupSection,
  CheckboxSection,
  RadioGroupSection,
  TextSection,
  NumberSection,
  IntegerSection,
  DigitsSection,
  TextAreaSection,
  DateSection,
  FileUploadSection,
  DropdownSection,
  TimePickerSection,
  BlockHeader,
};
export type { SectionProps, SummarySectionProps, ShowOnSummary };
export {
  NotEmptyString,
  SpecificString,
  SpecificOption,
  SpecificBooleanValue,
  IsNumberValidator,
  DateValidator,
  NotEmptyArrayValidator,
  FileNotUploadingValidator,
  FileUploadedValidator,
  CheckboxRequiredValidator,
  SpecificOptionValidator,
  NumberInRangeValidator,
  DatepickerNotEmptyValidator,
  EmptyValueOrNumberInRangeValidator,
  StringLengthValidator,
  NotEmptyStringValidator,
  NoSpecialCharacterValidator,
  NoEmojisValidator,
  EmailStringValidator,
  PhoneNumberValidator,
  isNumber,
  numberInRange,
  parseNumber,
  RegexValidator,
} from "./form/structure/validation";
export type {
  ValidationProps,
  NumberValidationProps,
  FileUploadValidationProps,
  FileNotUploadingValidatorProps,
  ValidationResultSchema,
  EmailValidationProps,
} from "./form/structure/validation";
export { formatMessage } from "./utils/i18n";
export { getGeneratorListData } from "./utils/formDataUtils";
export {
  FormPage,
  Form,
  FormSection,
  ReadOnlyForm,
  EditableForm,
  prefixSectionNames,
  findNavigatablePageIndex,
  defineFormDefaultValues,
  hasDynamicPageCountChanged,
} from "./form/structure";
export type {
  FormPageSchema,
  FormSchema,
  FormSectionSchema,
  InputSchema,
  InputSchemaOption,
  FormState,
  NavigationStateProps,
  FormSessionPersister,
} from "./form/structure";
export { allArrayPagesValid } from "./utils/arrayPages";
export {
  validateFormPage,
  getValidationForField,
  isSummaryPageValid,
} from "./utils/validationUtils";
export { setSessionItem, removeSessionItem, renameSessionItem } from "./utils/sessionStorage";
export { getSection, registerSection, registeredSections } from "./form/sectionRegistry";
export { SummaryBlankSection } from "./form/sections/summary/SummaryBlankSection";
export { default as SummaryOptionLabelSection } from "./form/sections/summary/SummaryOptionLabelSection";
export { StandardSummarySectionWrapper } from "./form/sections/summary/StandardSummarySectionWrapper";
