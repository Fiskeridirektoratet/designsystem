import { action } from "storybook/actions";

import type { FormPageSchema, FormSchema } from "../../form/structure";

const infoPage: FormPageSchema = {
  name: "infoPage",
  title: "Details",
  sections: [
    {
      name: "firstName",
      title: "First name",
      input: {
        type: "text",
      },
    },
    {
      name: "lastName",
      title: "Last name",
      input: {
        type: "text",
      },
    },
  ],
};

export const modalFormSchema: FormSchema = {
  name: "ModalFormForm",
  title: "Simple Modal Form",
  optionsTitle: "Modal form",
  pages: [infoPage],
  allowUnfinishedPages: true,
  useInternationalization: false,
  onSubmit: (data: unknown) => action("Form submitted")(data),
};
