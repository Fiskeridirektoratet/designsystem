import type { InfoTextPopOverProps } from "@fdir-react/index";

import { InfoTextPopOver } from "@fdir-react/index";

import type SectionProps from "../../types";

export const InfoTextPopOverSection = (props: SectionProps): React.JSX.Element => {
  const { section } = props;
  const inputProps = section.input?.props as InfoTextPopOverProps;
  if (!inputProps || !inputProps.text) {
    return <div />;
  }
  return (
    <div
      style={{
        position: "relative",
        padding: "0 2.5rem",
      }}
    >
      <InfoTextPopOver
        header={inputProps.header}
        text={inputProps.text}
        style={{
          ...inputProps.style,
        }}
      />
    </div>
  );
};
