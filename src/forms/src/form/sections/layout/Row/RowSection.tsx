// TODO - Share validation message option, needs some general improvements to error messages

import type { GridGapSize } from "@fdir-react/index";

import { Grid } from "@fdir-react/index";

import type { FormSection, FormSectionSchema } from "../../../structure";
import type SectionProps from "../../types";

import { getObjectPath } from "../../../../utils/objectUtils";
import Section from "../../SectionElement";
import { shouldRenderSection } from "../../utils";

const RowSection = ({ section, form, formState, refLookup }: SectionProps): React.JSX.Element => {
  const props = section.input?.props ?? {};
  const subSectionSchemas = section?.sections ?? [];

  const columns = (props.columns as number) ?? subSectionSchemas.length;
  const columnsMobile = (props.columnsMobile as number) ?? columns;
  const columnGap = props.columnGap as GridGapSize;
  const rowGap = props.rowGap as GridGapSize;
  const className = props.className as string;

  // Split hidden and visible elements
  // Leaving them in the grid creates blank slots
  const visibleSections: FormSection<FormSectionSchema>[] = [];
  const hiddenSections: FormSection<FormSectionSchema>[] = [];

  subSectionSchemas.forEach((schema) => {
    const sectionValue = getObjectPath(formState, schema.name.split("."), "");
    const visible = shouldRenderSection({ section: schema, form, match: sectionValue, formState });

    if (visible) {
      visibleSections.push(schema);
    } else {
      hiddenSections.push(schema);
    }
  });

  const gridElements = visibleSections.map((schema) =>
    Section({ section: schema, form, formState, refLookup }),
  );

  // Create hidden section elements even if they aren't shown
  // Otherwise we can end up with using more/less hooks than previous cycle
  void hiddenSections.map((schema) => Section({ section: schema, form, formState, refLookup }));

  return (
    <Grid
      columns={columns}
      columnGap={columnGap}
      rowGap={rowGap}
      columnsMobile={columnsMobile}
      className={className}
    >
      {gridElements}
    </Grid>
  );
};

export default RowSection;
