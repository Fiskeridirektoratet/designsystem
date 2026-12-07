import type SectionProps from "../../types";

import Section from "../../SectionElement";

const SubSection = ({
  section,
  form,
  formContext,
  formState,
  refLookup,
}: SectionProps): React.JSX.Element => {
  if (section.sections) {
    return (
      <>
        {section.sections.map((s) => (
          <Section
            key={s.name}
            section={s}
            form={form}
            formContext={formContext}
            formState={formState}
            refLookup={refLookup}
          />
        ))}
      </>
    );
  }
  return <div />;
};

export default SubSection;
