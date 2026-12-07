import { useState } from "react";

import { action } from "storybook/actions";

import type { FormPageSchema } from "../..";
import type { FormState, FormSchema, Form, PersistenceFormType } from "../../form/structure";

import { NotEmptyStringValidator } from "../..";
import { EditableForm, hasDynamicPageCountChanged } from "../../form/structure";
import { isSummaryPageValid } from "../../utils/validationUtils";

const DynamicArrayPageForm = () => {
  const page1 = {
    name: "event",
    title: "Hendelse",
    sections: [
      {
        name: "Navn",
        title: "Navn",
        input: {
          type: "text",
        },
      },
    ],
  };

  const dynamicPage = {
    name: "dynamicPage",
    title: "Målestasjon",
    dynamicArrayPage: true,
    sections: [
      {
        name: "test",
        title: "Test",
        input: {
          type: "text",
          validation: NotEmptyStringValidator({ message: "" }),
        },
      },
    ],
  };

  const summaryPage = {
    name: "summary",
    title: "Summary",
    validateAfter: ["*"],
    isPageValid: isSummaryPageValid,
    sections: [
      {
        name: "summary",
        input: { type: "summary" },
      },
    ],
  } as FormPageSchema;

  const [formData, setFormData] = useState<FormState>({});
  const [schemaCreationTime, setSchemaCreationTime] = useState(0);

  const schema: FormSchema = {
    allowUnfinishedPages: true,
    name: "DynamicArrayPageForm",
    title: "Dynamic array page",
    subtitle: "Demonstrate dynamic array pages",
    pages: [page1, dynamicPage, summaryPage],
    useInternationalization: false,
    useSessionStorage: false,
    sessionPersister: {
      setPersistedData: (_data: FormState, form: PersistenceFormType) => {
        // Show draft banner if possible
        if ("formStates" in form && !form.formStates.showDraftBanner) {
          form.formStates.setShowDraftBanner(true);
        }
      },
    },
    onSubmit: (data: FormState) => action("Form submitted")(data),
    allowSubmission: false,
    schemaCreationTime,
    onFormDataChange: (data, form) => {
      if (JSON.stringify(data) !== JSON.stringify(formData)) {
        setFormData(data);

        if (hasDynamicPageCountChanged(form as Form, data, formData)) {
          setSchemaCreationTime(new Date().getTime() / 1000);
        }
      }
    },
  };

  return EditableForm(schema, formData);
};

export default DynamicArrayPageForm;
