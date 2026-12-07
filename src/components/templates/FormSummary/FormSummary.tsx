import type { ReactElement } from "react";

import type { TypographyTagTypes } from "@fdir-react/components/data-presentation";
import type { FormSummaryPageProps } from "@fdir-react/components/templates/FormSummary/types.ts";
import type { SummaryHeadingLevel } from "@fdir-react/components/templates/Summary/components/SummaryHeader";

import { FormSummaryPage } from "./components/FormSummaryPage";

/** DTO props must be formatted per implementation. */
export interface FormSummaryPagePropsWithKey extends FormSummaryPageProps {
  key: string;
}

export interface SummaryPageProps {
  sections: FormSummaryPagePropsWithKey[];
  headingLevel?: SummaryHeadingLevel;
  subHeadingLevel?: TypographyTagTypes;
}

export const FormSummary = (props: SummaryPageProps): ReactElement => (
  <div>
    {props.sections.map((section: FormSummaryPagePropsWithKey) => {
      const { key, ...rest } = section;
      return (
        <div key={key}>
          <FormSummaryPage {...rest} />
          <br />
        </div>
      );
    })}
  </div>
);
