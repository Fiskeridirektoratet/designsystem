import React from "react";

import { FeedbackBox as FeedbackBoxElement } from "@fdir-react/index";

interface FeedbackBoxProps {
  errorText: string;
  successText: string;
  showCloseButton?: boolean;
}

const FeedbackBox = (props: FeedbackBoxProps): React.JSX.Element => {
  const { errorText, successText, showCloseButton = true } = props;

  if (errorText == null && successText == null) {
    return <div />;
  }

  return (
    <FeedbackBoxElement
      name="feedbackBox"
      text={errorText ?? successText}
      variant={successText ? "success" : "error"}
      showCloseButton={showCloseButton}
    />
  );
};

export default FeedbackBox;
