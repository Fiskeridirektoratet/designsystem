import { useState } from "react";

import type { FormState, FormSchema } from "../../form/structure";
import type { FormPageSchema } from "../../form/structure/types";
import type { FileUploadResult } from "./validationPage.utils";

import {
  CheckboxRequiredValidator,
  DateValidator,
  EmailStringValidator,
  FileUploadedValidator,
  NotEmptyArrayValidator,
  NotEmptyStringValidator,
  NumberInRangeValidator,
  PhoneNumberValidator,
  SpecificOptionValidator,
  StringLengthValidator,
  RegexValidator,
} from "../..";
import { EditableForm } from "../../form/structure";
import { isSummaryPageValid } from "../../utils/validationUtils";
import {
  customDeleteFile,
  customDownloadUrl,
  customGetFileName,
  customSuccessHandler,
  customUploadFunc,
  licenseeOptions,
  maxReportDate,
  sedimentTypes,
  siteOptions,
  yesNoOptions,
} from "./validationPage.utils";

const ValidationPageForm = () => {
  const validationPage1 = {
    name: "validationPage1",
    title: "Info 1",
    sections: [
      {
        name: "archiveCaseNumber",
        title: "Saksnummer",
        input: {
          type: "text",
          validation: RegexValidator({
            message: "Saksnummer må være på formatet KV-12345",
            regex: /^KV-\d+$/,
            required: true,
            emptyFieldMessage: "Saksnummer må fylles ut",
          }),
        },
      },
      {
        // Date format must be ISO8601 to not cause issues
        name: "measurementDate",
        title: "Gjennomført dato",
        description: "",
        input: {
          type: "date",
          validation: DateValidator({
            // Should humanize the date here
            message: `Valgt dato kan ikke være etter ${maxReportDate.toLocaleDateString()}`,
            emptyFieldMessage: "Oppgi gjennomført dato",
            required: true,
            max: maxReportDate,
          }),
          props: {
            summaryFormat: "dd.MM.yyyy",
            dateFormat: "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
            max: maxReportDate,
          },
        },
      },
      {
        name: "incidentTimeDiscovered",
        title: "Oppdaget tid",
        input: {
          type: "time",
          validation: NotEmptyStringValidator({
            message: "Oppgi oppdaget tid",
          }),
        },
      },
      {
        name: "locationName",
        title: "Nærmeste sted på land",
        input: {
          type: "text",
          validation: NotEmptyStringValidator({
            message: "Oppgi nærmeste sted på land",
          }),
          props: {
            maxCharacters: 70,
          },
        },
      },
      {
        name: "comment",
        title: "Kommentar",
        input: {
          type: "textArea",
          validation: StringLengthValidator({
            required: true,
            emptyFieldMessage: "Feltet kan ikke være tomt",
            message: "Du kan ikke skrive mer enn 4000 tegn.",
            min: 1,
            max: 4000,
          }),
          props: {
            rows: 8,
            maxCharacters: 4000,
          },
        },
      },
      {
        name: "phSea",
        title: "pH i sjø",
        description: "",
        input: {
          type: "number",
          onlyPositive: true,
          validation: NumberInRangeValidator({
            message: "Fyll inn verdi mellom 4.5 og 8.5 pH",
            min: 4.5,
            max: 8.5,
          }),
          postUnit: "pH",
          props: {
            maxCharacters: 5,
          },
        },
      },
      {
        name: "col2row3",
        input: {
          type: "row",
        },
        sections: [
          {
            name: "ehSea",
            title: "Eh i sjø",
            description: "",
            input: {
              type: "integer",
              validation: NumberInRangeValidator({
                message: "Fyll inn verdi mellom -300 og 450 mV",
                disableDecimals: true,
                min: -300,
                max: 450,
              }),
              postUnit: "mV",
              props: {
                maxCharacters: 5,
              },
            },
          },
          {
            name: "refElectrode",
            title: "Ref.elektrode",
            description: "",
            input: {
              type: "integer",
              validation: NumberInRangeValidator({
                message: "Fyll inn verdi mellom -300 og 450 mV",
                disableDecimals: true,
                min: -300,
                max: 450,
              }),
              postUnit: "mV",
              props: {
                maxCharacters: 5,
              },
            },
          },
        ],
      },
      {
        name: "phone",
        title: "Telefon",
        input: {
          type: "text",
          validation: PhoneNumberValidator({
            required: true,
            message: "Oppgi gyldig telefonnummer",
            emptyFieldMessage: "Oppgi telefonnummer",
          }),
          props: {
            min: 1,
            maxCharacters: 256,
            type: "tel",
            autoComplete: "tel-local",
          },
        },
      },
      {
        name: "email",
        title: "E-post",
        input: {
          type: "text",
          validation: EmailStringValidator({
            required: true,
            minNumEmails: 1,
            maxNumEmails: 1,
            message: "Oppgi en gyldig e-postadresse, f. eks. navn@eksempel.no",
            emptyFieldMessage: "Oppgi e-postadresse",
          }),
          props: {
            min: 1,
            maxCharacters: 256,
            type: "email",
            autoComplete: "email",
          },
        },
      },
      {
        name: "exemptionAttachmentFile",
        title: "Eventuell dokumentasjon",
        input: {
          type: "fileUpload",
          required: true,
          props: {
            fileSpecifiers: `image/*,application/pdf,application/vnd.ms-excel,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
            // Fake funksjoner for få simulere ekte oppførsel
            customUpload: (data: FormData): Promise<FileUploadResult> => customUploadFunc(data),
            getFileDownloadUrl: (file: Record<string, string>): string => customDownloadUrl(file),
            fileUploadSuccessHandler: customSuccessHandler,
            getFileName: customGetFileName,
            deleteFile: customDeleteFile,
            clearOnUploadSuccess: true,
            multiple: true,
            maxFileSize: 20 * 1024 * 1024,
            fileListTexts: {
              modalCancel: "Nei, avbryt",
              modalConfirm: "Ja, slett filen",
              modalTitle: "Slette fil?",
              modalText: "Vil du slette filen",
              progressDone: "Ferdig opplastet",
            },
            fileUploadTexts: {
              genericError: "Kunne ikke laste opp filen",
              largeFile: "Filen er for stor",
              formatNotSupported: "Filformat ikke støttet",
              longFileName: "Filen har for langt navn",
              uploadLabel: "Last opp, eller dra og slipp fil",
            },
          },
          validation: FileUploadedValidator({
            required: true,
            message: "Du må laste opp eventuell dokumentasjon. Maksimalt 20 filer kan lastes opp.",
            maxNumFiles: 20,
          }),
        },
      },
    ],
  };

  const validationPage2 = {
    name: "validationPage2",
    title: "Info 2",
    sections: [
      {
        name: "siteName",
        title: "Lokalitet",
        input: {
          type: "dropdown",
          options: siteOptions,
          validation: SpecificOptionValidator({
            message: "Oppgi lokalitet",
            options: siteOptions,
          }),
        },
      },
      {
        name: "organizationNumber",
        title: "Oppdragsgiver",
        input: {
          type: "radio",
          options: licenseeOptions,
          validation: SpecificOptionValidator({
            message: "Oppgi oppdragsgiver",
            options: licenseeOptions,
          }),
        },
      },
      {
        name: "hasContract",
        title: "Jeg har kontrakt med noen som eier et fiskefartøy",
        input: {
          type: "selectOne",
          options: yesNoOptions,
          validation: SpecificOptionValidator({
            message: "Oppgi om du har kontrakt",
            options: yesNoOptions,
          }),
        },
      },
      {
        name: "sedimentType",
        title: "Sedimenttype",
        input: {
          type: "checkboxGroup",
          options: sedimentTypes,
          validation: NotEmptyArrayValidator({
            message: "Oppgi sedimenttyper",
            options: sedimentTypes,
          }),
        },
      },
      {
        name: "confirmation",
        showOnSummary: false,
        input: {
          type: "consent",
          props: {
            description:
              "Som turistfiskevirksomhet er dere forpliktet til å overholde reglene for turistfiske.",
            checkboxLabel: "Jeg har lest og forstått regelverket.",
          },
          validation: CheckboxRequiredValidator({
            message: "Huk av at du har lest og forstått regelverket for turistfiske",
          }),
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
  const [schemaCreationTime] = useState(0);

  const schema: FormSchema = {
    allowUnfinishedPages: true,
    name: "ValidationPageForm",
    title: "Validations",
    subtitle: "Demonstrate some of the validations",
    pages: [validationPage1, validationPage2, summaryPage],
    useInternationalization: false,
    requiredFieldsLabelOverride: "Alle felt i dette skjemaet må fylles ut.",
    useSessionStorage: false,
    onSubmit: (_data: FormState) => alert("Form submitted!"),
    schemaCreationTime,
    onFormDataChange: (data) => {
      if (JSON.stringify(data) !== JSON.stringify(formData)) {
        setFormData(data);
      }
    },
  };

  return EditableForm(schema, formData);
};

export default ValidationPageForm;
