import type { ReactNode, RefObject } from "react";
import type { UseFormReturn } from "react-hook-form";

import type { useSectionHelpers } from "../../hooks/useSectionHelpers";
import type { FormSection, Form, InputOption, FormInput, FormState } from "../structure";

interface SectionProps {
  section: FormSection;
  form: Form;
  formState: FormState;
  formStateToCompare?: FormState;
  formContext?: UseFormReturn;
  subSections?: React.JSX.Element;
  sectionHelpers?: ReturnType<typeof useSectionHelpers>;
  refLookup?: RefObject<Record<string, HTMLElement>>;
}

interface SectionPropsWithDepth extends SectionProps {
  sectionDepth: number;
}

export type MandatoryOption = InputOption & { label: string; value: string };
type MandatoryOptionsFormSection = FormSection & {
  input: FormInput & {
    options: MandatoryOption[];
  };
};

export type MandatoryOptionsSectionProps = SectionPropsWithDepth & {
  section: MandatoryOptionsFormSection;
};

export type AnySectionProps = SectionProps | SectionPropsWithDepth | MandatoryOptionsSectionProps;

export interface SectionRenderProps {
  section: FormSection;
  form: Form;
  match?: unknown;
  formState: FormState;
}

export interface SummarySectionProps {
  key?: string;
  form: Form;
  formState: FormState;
  section: FormSection;
  sectionDepth: number;
  formStateToCompare?: FormState;
  sectionHelpers?: ReturnType<typeof useSectionHelpers>;
}

export type MandatoryOptionsSummarySectionProps = SummarySectionProps & {
  section: MandatoryOptionsFormSection;
};

export type SummaryFileSectionProps = SummarySectionProps & {
  section: FormSection & {
    input: FormInput & {
      props: Record<string, unknown> & {
        getFileDownloadUrl: (file: unknown) => string;
        getFileName: (file: unknown) => string;
        getAnchorElement?: (file: unknown, summary?: boolean) => ReactNode;
      };
    };
  };
};

export type AnySummarySectionProps =
  | SummarySectionProps
  | MandatoryOptionsSummarySectionProps
  | SummaryFileSectionProps;

export default SectionProps;
