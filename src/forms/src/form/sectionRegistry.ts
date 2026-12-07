import { SelectMultipleSection } from "@fdir-react/components/inputs/SelectMultiple/SelectMultipleSection.tsx";
import { SelectSingleSection } from "@fdir-react/components/inputs/SelectSingle/SelectSingleSection.tsx";
import { ListPanelSection } from "@fdir-react/forms/src/form/sections/layout/ListPanel/ListPanelSection.tsx";

import type { AnySectionProps, AnySummarySectionProps } from "./sections/types";
import type { FormSection, FormSectionSchema } from "./structure";

import ButtonSection from "./sections/input/Button/ButtonSection";
import CheckboxSection from "./sections/input/Checkbox/CheckboxSection";
import CheckboxGroupSection from "./sections/input/CheckboxGroup/CheckboxGroupSection";
import ConsentSection from "./sections/input/Consent/ConsentSection";
import CoordinateSection from "./sections/input/Coordinate/CoordinateSection";
import DateSection from "./sections/input/Date/DateSection";
import DigitsSection from "./sections/input/Digits/DigitsSection";
import DropdownSection from "./sections/input/Dropdown/DropdownSection";
import FileUploadSection from "./sections/input/FileUpload/FileUploadSection";
import IntegerSection from "./sections/input/Integer/IntegerSection";
import NumberSection from "./sections/input/number/NumberSection";
import RadioGroupSection from "./sections/input/Radio/RadioGroupSection";
import SelectOneSection from "./sections/input/SelectOne/SelectOneSection";
import TextSection from "./sections/input/Text/TextSection";
import TextAreaSection from "./sections/input/TextArea/TextAreaSection";
import TimePickerSection from "./sections/input/Time/TimePickerSection";
import AddDynamicPageSection from "./sections/layout/AddDynamicPage/AddDynamicPageSection";
import AddNewListSection from "./sections/layout/AddNewList/AddNewListSection";
import { AlertSection } from "./sections/layout/Alert/AlertSection";
import { ModalErrorSection } from "./sections/layout/Alert/ModalErrorAlertSection";
import { BlockHeaderSection } from "./sections/layout/BlockHeader/BlockHeaderSection";
import FeedbackBoxSection from "./sections/layout/BoxFeedback/FeedbackBoxSection";
import HelpTextBoxSection from "./sections/layout/BoxHelpText/HelpTextBoxSection";
import { InfoTextPopOverSection } from "./sections/layout/InfoTextPopOver/InfoTextPopOver";
import ListSection from "./sections/layout/List/ListSection";
import RemoveListSection from "./sections/layout/List/RemoveListSection";
import RowSection from "./sections/layout/Row/RowSection";
import Separator from "./sections/layout/Separator/Separator";
import SectionTemplate from "./sections/layout/Template/TemplateSection";
import { SummaryBlankSection } from "./sections/summary/SummaryBlankSection";
import SummaryBlockHeaderSection from "./sections/summary/SummaryBlockHeaderSection";
import SummaryCheckboxGroupSection from "./sections/summary/SummaryCheckboxGroupSection";
import SummaryCheckboxSection from "./sections/summary/SummaryCheckboxSection";
import SummaryConsentSection from "./sections/summary/SummaryConsentSection";
import SummaryDateSection from "./sections/summary/SummaryDateSection";
import SummaryFileSection from "./sections/summary/SummaryFileSection";
import SummaryListSection from "./sections/summary/SummaryListSection";
import SummaryOptionLabelSection from "./sections/summary/SummaryOptionLabelSection";
import SummarySection from "./sections/summary/SummarySection";
import SummaryStringSection from "./sections/summary/SummaryStringSection";
import SummaryTextAreaSection from "./sections/summary/SummaryTextAreaSection";
import SummaryTextWithPreviousValueSection from "./sections/summary/SummaryTextWithPreviousValueSection";
import SummaryTimePickerSection from "./sections/summary/SummaryTimePickerSection";

type SectionConstructorType = ({ section, subSections }: AnySectionProps) => React.JSX.Element;
type SummarySectionConstructorType = (
  props: AnySummarySectionProps,
) => React.JSX.Element | React.JSX.Element[] | null;

export interface SectionMetadata {
  template?: boolean;
  generator?: boolean;
  summary?: boolean;
  noBox?: boolean;
  noBoxTitle?: boolean;
  hasValidation?: boolean;
  defaultValue?: unknown;
  hasOwnLabel?: boolean;
  liveValidation?: boolean;
  showOptionalLabel?: boolean;
  sectionBoxClass?: string;
}

export const registeredSections: Record<string, SectionConstructorType> = {};
const registeredMetadata: Record<string, SectionMetadata> = {};
const registeredSummarySections: Record<string, SummarySectionConstructorType> = {};

export const getSection = (name: string): SectionConstructorType => registeredSections[name];
export const getSummarySection = (name: string): SummarySectionConstructorType =>
  registeredSummarySections[name];
const getSectionMetadata = (name: string): SectionMetadata => registeredMetadata[name];
const getSectionMetadataValue = (
  name: string | undefined,
  key: keyof SectionMetadata,
  def: unknown,
): unknown => {
  if (name) {
    const metadata = getSectionMetadata(name) ?? {};
    const value = metadata[key];

    return value === undefined ? def : value;
  }

  return def;
};

type SectionUnion = FormSectionSchema | FormSection;

export const sectionIsTemplate = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "template", false);
export const sectionIsGenerator = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "generator", false);
export const sectionIsSummary = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "summary", false);
export const sectionHasValidation = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "hasValidation", true);
export const sectionDefaultValue = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "defaultValue", "");
export const sectionHasNoBox = (section: SectionUnion) =>
  section.noBox ? section.noBox : getSectionMetadataValue(section?.input?.type, "noBox", false);
export const sectionHasNoBoxTitle = (section: SectionUnion) =>
  section.noBoxTitle ? section.noBoxTitle : (section?.input?.type, "noBoxTitle", false);
export const sectionProvidesLabel = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "hasOwnLabel", false);
export const sectionBoxClass = (section: SectionUnion): string =>
  getSectionMetadataValue(section?.input?.type, "sectionBoxClass", "non-summary-section") as string;

export const optionalSection = (section: SectionUnion) => {
  // Containers with no input shouldn't be required
  if (!section.input) {
    return false;
  }

  const optional = getSectionMetadataValue(
    section.input?.type,
    "showOptionalLabel",
    !section?.input?.required,
  );

  return optional;
};

// If live validation should be turned on with any change, rather than waiting for blur
export const sectionLiveValidate = (section: SectionUnion) =>
  getSectionMetadataValue(section?.input?.type, "liveValidation", false);

export const splitTemplateNonTemplateSections = (section: SectionUnion) => {
  const templateSections = [] as SectionUnion[];
  const nonTemplateSections = [] as SectionUnion[];

  if (section.sections) {
    section.sections.forEach((s) => {
      const template = sectionIsTemplate(s);

      if (template) {
        templateSections.push(s);
      } else {
        nonTemplateSections.push(s);
      }
    });
  }

  return [templateSections, nonTemplateSections];
};

export const registerSection = (
  name: string,
  section: SectionConstructorType,
  metadata?: SectionMetadata,
  summarySection?: SummarySectionConstructorType,
): void => {
  registeredSections[name] = section;
  registeredMetadata[name] = metadata ?? {};
  registeredSummarySections[name] = summarySection ?? SummaryStringSection;
};

const initializeInternalSections = (): void => {
  // Simple / standalone sections
  registerSection(
    "checkboxGroup",
    CheckboxGroupSection,
    { defaultValue: [], hasOwnLabel: true },
    SummaryCheckboxGroupSection,
  );
  registerSection(
    "checkbox",
    CheckboxSection,
    { defaultValue: false, liveValidation: true },
    SummaryCheckboxSection,
  );
  registerSection(
    "radio",
    RadioGroupSection,
    { defaultValue: [], hasOwnLabel: true, liveValidation: true },
    SummaryOptionLabelSection,
  );
  registerSection(
    "adaptive-single-option-select",
    SelectSingleSection,
    { defaultValue: [], hasOwnLabel: true, liveValidation: true },
    SummaryOptionLabelSection,
  );
  registerSection(
    "select-multiple",
    SelectMultipleSection,
    { defaultValue: [], hasOwnLabel: true, liveValidation: true },
    SummaryCheckboxSection,
  );
  registerSection(
    "consent",
    ConsentSection,
    { defaultValue: false, liveValidation: true },
    SummaryConsentSection,
  );
  registerSection("text", TextSection, { hasOwnLabel: true });
  registerSection("number", NumberSection, { hasOwnLabel: true });
  registerSection("integer", IntegerSection, { hasOwnLabel: true });
  registerSection("digits", DigitsSection, { hasOwnLabel: true });
  registerSection("coordinate", CoordinateSection, { hasOwnLabel: true });
  registerSection("number-with-format", NumberSection, { hasOwnLabel: true }, SummaryStringSection);
  registerSection(
    "text-with-previous-value",
    TextSection,
    { hasOwnLabel: true },
    SummaryTextWithPreviousValueSection,
  );
  registerSection(
    "number-with-previous-value",
    NumberSection,
    { hasOwnLabel: true },
    SummaryTextWithPreviousValueSection,
  );
  registerSection("textArea", TextAreaSection, { hasOwnLabel: true }, SummaryTextAreaSection);
  registerSection(
    "selectOne",
    SelectOneSection,
    { hasOwnLabel: true, liveValidation: true },
    SummaryOptionLabelSection,
  );
  registerSection(
    "date",
    DateSection,
    { hasOwnLabel: true, liveValidation: true },
    SummaryDateSection,
  );
  registerSection("time", TimePickerSection, { hasOwnLabel: true }, SummaryTimePickerSection);
  registerSection(
    "dropdown",
    DropdownSection,
    { hasOwnLabel: true, liveValidation: true },
    SummaryOptionLabelSection,
  );
  registerSection(
    "info-text-popover",
    InfoTextPopOverSection,
    { noBox: true, showOptionalLabel: false },
    SummaryBlankSection,
  );
  registerSection("row", RowSection, {
    showOptionalLabel: false,
    sectionBoxClass: "row-box-class",
  });
  registerSection(
    "separator",
    Separator,
    { noBox: true, hasValidation: false, showOptionalLabel: false },
    SummaryBlankSection,
  );
  registerSection("feedbackBox", FeedbackBoxSection, { hasValidation: false }, SummaryBlankSection);
  registerSection(
    "helpTextBox",
    HelpTextBoxSection,
    { hasValidation: false, sectionBoxClass: "help-text-section" },
    SummaryBlankSection,
  );
  registerSection(
    "block-header",
    BlockHeaderSection,
    { sectionBoxClass: "block-header-section", noBoxTitle: true, noBox: true },
    SummaryBlockHeaderSection,
  );
  registerSection("alert", AlertSection, { hasOwnLabel: true });
  registerSection("listpanel", ListPanelSection, {});
  registerSection("modal-error", ModalErrorSection, { hasOwnLabel: true });

  // These need to be used together, see README
  registerSection(
    "sectionList",
    ListSection,
    {
      generator: true,
      defaultValue: [{}],
      hasValidation: false,
      noBox: true,
      showOptionalLabel: false,
    },
    SummaryListSection,
  );
  registerSection("template", SectionTemplate, {
    template: true,
    hasValidation: false,
    showOptionalLabel: false,
  });
  registerSection(
    "addDynamicPage",
    AddDynamicPageSection,
    { hasValidation: false, hasOwnLabel: true },
    SummaryBlankSection,
  );
  registerSection("addListItem", AddNewListSection, { hasValidation: false }, SummaryBlankSection);
  registerSection(
    "removeListItem",
    RemoveListSection,
    { hasValidation: false },
    SummaryBlankSection,
  );
  // Work in progress, use at own risk
  registerSection("button", ButtonSection, {});
  registerSection("summary", SummarySection, {
    hasValidation: false,
    showOptionalLabel: false,
    summary: true,
    sectionBoxClass: "summary-section-box",
  });
  registerSection(
    "fileUpload",
    FileUploadSection,
    { hasOwnLabel: true, defaultValue: [] },
    SummaryFileSection,
  );
};

initializeInternalSections();
