import { Alert, Typography } from "@fdir-react/index";

import type SectionProps from "../../types";

import { formatMessage } from "../../../../utils/i18n";

export const ModalErrorSection = ({ section, form }: SectionProps): React.JSX.Element => {
  const sectionInputProps = section?.input?.props ?? {};

  const contactHref = (sectionInputProps.contactHref ??
    "https://dialog.fiskeridir.acossky.no/dialogue/FD-98") as string;

  const alertContent = (
    <Typography marginAfter="none" marginBefore="none" tag="p" variant="body">
      {formatMessage(form, "FdirForms.ModalError.BodyBefore")}{" "}
      <a href={contactHref} target="_blank" rel="noopener noreferrer">
        {formatMessage(form, "FdirForms.ModalError.Contact")}
      </a>{" "}
      {formatMessage(form, "FdirForms.ModalError.BodyAfter")}
    </Typography>
  );

  return (
    <Alert
      title={formatMessage(form, "FdirForms.ModalError.Title")}
      type="danger"
      icon="Attention"
      showCloseButton={false}
    >
      {alertContent}
    </Alert>
  );
};
