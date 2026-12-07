import type SectionProps from "../../types";

import FeedbackBox from "./FeedbackBoxElement";

interface FeedbackBoxInputProps {
  errorText: string;
  successText: string;
  showCloseButton?: boolean;
}

const FeedbackSection = ({ section, subSections }: SectionProps): React.JSX.Element => {
  /* TODO: Refactor for typesafety and consistency.
   * Here we have made som invisible mapping of the props from the section to the FeedbackBox element. Not ideal.
   * Changing this could have a ripple effect on the rest of the dependent codebase.
   * Ideally we should use the FeedbacBox interface as a type for the section.input.props
   * The change would require refactoring and testing, and is way out of scope for task it was discovered in. */
  const { errorText, successText, showCloseButton }: FeedbackBoxInputProps = (section.input
    ?.props as unknown as FeedbackBoxInputProps) ?? {
    errorText: "",
    successText: "",
    showCloseButton: true,
  };

  return (
    <>
      <FeedbackBox
        errorText={errorText}
        successText={successText}
        showCloseButton={showCloseButton}
      />
      {subSections}
    </>
  );
};

export default FeedbackSection;
