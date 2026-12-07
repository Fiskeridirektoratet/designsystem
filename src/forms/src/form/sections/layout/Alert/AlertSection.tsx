import type { AlertIcons, AlertTypes } from "@fdir-react/index";

import { Alert, Typography } from "@fdir-react/index";

import type SectionProps from "../../types";

export const AlertSection = ({ section }: SectionProps): React.JSX.Element => {
  const sectionInputProps = section?.input?.props ?? {};

  const contentText = (sectionInputProps.content ?? "") as string;
  const title = section.title;
  const type = (sectionInputProps.type ?? "info") as AlertTypes;
  const icon = (sectionInputProps.icon ?? "Info") as AlertIcons;
  const showCloseButton = (sectionInputProps.showCloseButton ?? false) as boolean;

  if (contentText) {
    const alertContent = (
      <Typography marginAfter="none" marginBefore="none" tag="p" variant="body">
        {contentText}
      </Typography>
    );

    return (
      <Alert title={title} type={type} icon={icon} showCloseButton={showCloseButton}>
        {alertContent}
      </Alert>
    );
  }

  return <Alert title={title} type={type} icon={icon} showCloseButton={showCloseButton} />;
};
