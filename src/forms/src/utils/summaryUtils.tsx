import React from "react";
import { useFormContext } from "react-hook-form";

import { useSectionHelpers } from "@fdir-react/forms/src";
import { Alert, SummarySubHeader } from "@fdir-react/index";
import clsx from "clsx";

import type { FormInput, FormSchema, FormSection, Form } from "../form/structure";

import { getSummarySection, sectionIsSummary } from "../form/sectionRegistry";
import {
  shouldRenderSection,
  shouldShowOnSummary,
  shouldSectionShowDiff,
} from "../form/sections/utils";
import {
  formatMessage,
  formatSectionDescription,
  formatSectionMessage,
  formatSectionTitle,
} from "./i18n";

const handleInternationalization = (section: FormSection, form: Form) => {
  const newSection = Object.assign(Object.create(Object.getPrototypeOf(section)), section);
  if (newSection.title) {
    newSection.title = formatSectionTitle(form, section, undefined, newSection.title);
  }
  if (newSection.description) {
    newSection.description = formatSectionDescription(
      form,
      section,
      undefined,
      newSection.description,
    );
  }

  return newSection;
};

export const getNextDepth = (section: FormSection, depth?: number) =>
  (depth ?? 0) + (section.input?.props?.indent ? 1 : 0);

const MissingSummaryComp = ({ form, type }: { form: Form | FormSchema; type: string }) => {
  const formattingValues = {
    type,
  };

  return (
    <div
      style={{
        padding: "24px 40px 24px 40px",
      }}
    >
      <Alert
        title={formatMessage(form, "Fdir.Forms.Missing.Summary.Component", formattingValues)}
        type="danger"
        icon="Attention"
        showCloseButton={false}
      />
    </div>
  );
};

const createSummaryComponent = (
  section: FormSection,
  sectionInput: FormInput,
  form: Form,
  formState: Record<string, unknown>,
  sectionDepth: number,
  index?: string,
  formStateToCompare?: Record<string, unknown>,
): React.JSX.Element | React.JSX.Element[] => {
  const formContext = useFormContext();
  const sectionHelpers = useSectionHelpers({
    section,
    formContext,
    form,
    formState,
  });
  const SummaryComp = getSummarySection(sectionInput.type);
  if (SummaryComp) {
    const content = SummaryComp({
      formState,
      section: handleInternationalization(section, form),
      sectionDepth,
      form,
      formStateToCompare,
      sectionHelpers,
    });

    if (!content || (Array.isArray(content) && content.length === 0)) {
      return <></>;
    }

    return (
      <div
        key={`${section.name}-${index}`}
        className={clsx("fdir-summary_summary-row_wrapper", {
          "fdir-forms-section-diff-found": shouldSectionShowDiff(
            section,
            formState,
            formStateToCompare,
          ),
          "fdir-forms-summary-validation-error": !!form.formStates.validationMessages[section.name],
        })}
      >
        {content}
      </div>
    );
  }

  return MissingSummaryComp({ form, type: sectionInput.type });
};

export const handleSectionKeyArray = (
  section: FormSection<FormSchema>,
  form: Form,
  formState: Record<string, unknown>,
  sectionDepth: number,
  formStateToCompare?: Record<string, unknown>,
): React.JSX.Element[] => {
  const isSectionList = section.input?.type === "sectionList";
  const isLeafNode = !section.sections || section.sections.length === 0;

  let { showOnSummary } = section;
  showOnSummary =
    showOnSummary ??
    shouldShowOnSummary({ section, form, formState }) ??
    shouldRenderSection({ section, form, formState });
  if (showOnSummary && typeof showOnSummary === "function") {
    showOnSummary = showOnSummary(formState);
  }

  const validSectionTypesForSummary = !sectionIsSummary(section) && showOnSummary;
  const shouldDisplaySummary = section && section.input && validSectionTypesForSummary;

  if (isSectionList || (shouldDisplaySummary && isLeafNode)) {
    const sumComp = createSummaryComponent(
      section,
      section.input as FormInput,
      form,
      formState,
      sectionDepth,
      section.formatingValues?.index,
      formStateToCompare,
    );

    if (!sumComp) {
      return [];
    }
    return Array.isArray(sumComp) ? sumComp : [sumComp];
  }
  const subSections =
    section.sections?.flatMap((subSection) =>
      handleSectionKeyArray(
        subSection,
        form,
        formState,
        getNextDepth(section, sectionDepth),
        formStateToCompare,
      ),
    ) ?? undefined;
  if (!subSections || !showOnSummary) {
    return [];
  }
  if (!section.title) {
    return subSections;
  }

  const heading = (
    <SummarySubHeader
      key={`${section.title}-${section.formatingValues?.index}`}
      text={formatSectionMessage(form, section, section.title)}
      tag={form.schema.summarySubHeadingLevel}
    />
  );

  return [heading, ...subSections];
};
