import type { IntlShape } from "react-intl";
import { useIntl } from "react-intl";

import type { Form, FormSchema, FormSection, FormPage, FormPageSchema } from "../form/structure";

import translations from "../translations";

const DEFAULT_LOCALE = "nb";
const FDIR_FORMS_LANGUAGE_PREFIX = "FdirForms";
const FDIR_LANGUAGE_PREFIX = "Fdir";

function isBrowser() {
  return typeof window !== "undefined";
}

const getLocaleFromCookie = () => {
  /* eslint no-useless-escape: 'off' */
  if (!isBrowser()) {
    return "nb";
  }
  const cookies = document.cookie.split("; ");
  let result = "nb";

  for (let i = 0; i < cookies.length; i += 1) {
    const currentCookie = cookies[i];
    const item = currentCookie.split("=");
    const storedKey = item[0];
    const storedValue = item.slice(1).join("=");

    if (storedKey === "minside_locale") {
      result = decodeURIComponent(storedValue);
      break;
    }
  }
  return result;
};

const getLocale = (form?: Form | FormSchema): string => {
  if (form?.locale) {
    return form.locale;
  }

  if (typeof document !== "undefined") {
    return getLocaleFromCookie() ?? DEFAULT_LOCALE;
  }

  return DEFAULT_LOCALE;
};

export const getLocaleTranslation = (form: Form | FormSchema): Record<string, string> => {
  const locale = getLocale(form);
  const formMessages = translations[locale] ?? {};
  let formTranslations = form.translationMessages;

  // If the form has a object at the locale key then we should use the messages from there
  if (formTranslations && typeof formTranslations[locale] === "object") {
    formTranslations = formTranslations[locale] as Record<string, string>;
  }

  return { ...formMessages, ...(formTranslations as Record<string, string>) };
};

const useIntlSafe = (): IntlShape | undefined => {
  try {
    return useIntl();
  } catch {
    // Not wrapped in IntlProvider, show warning?
    return undefined;
  }
};

export interface FormatMessageWithoutIntlProps {
  message: string;
  translationMap?: Record<string, string | Record<string, string>>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  values?: Record<string, any>;
}

export const formatMessageWithoutIntl = (props: FormatMessageWithoutIntlProps): string => {
  // Do simple templating, as we aren't using Intl formating
  // Replace {key} with `formatingValues[key]`

  const { message, values } = props;
  const formatingValues = values ?? {};
  const regexp = /\{(.*?)\}/g;
  return message.replace(regexp, (_, key) => formatingValues[key] ?? "");
};

export const formatMessage = (
  form: Form | FormSchema,
  message: string,
  values?: Record<string, string>,
  fallback?: string,
): string => {
  if (message && typeof message === "string") {
    const formUseI18n = form?.useInternationalization ?? true;
    const internalMessage =
      message.startsWith(`${FDIR_LANGUAGE_PREFIX}.`) ||
      message.startsWith(`${FDIR_FORMS_LANGUAGE_PREFIX}.`);
    const formatingValues = values ?? {};

    // Messages from FdirForms should always use internationalization
    if (formUseI18n || internalMessage) {
      const intl = useIntlSafe();
      const defaultMessage = fallback ?? `Unknown translation id '${message}'`;

      if (intl) {
        const result = intl.formatMessage(
          {
            id: message,
            defaultMessage,
          },
          formatingValues,
        );

        if (result !== defaultMessage) {
          return result;
        }
      }
      if (internalMessage) {
        // Do an attempt at translating even if intl isn't available

        const locale = getLocale(form);
        const formMessages = translations[locale] ?? {};
        const formMessage = formMessages[message];

        return formatMessageWithoutIntl({ message: formMessage, values: formatingValues });
      }
      return defaultMessage;
    } else {
      return formatMessageWithoutIntl({ message, values: formatingValues });
    }
  }

  return message;
};

export const formatMessageFromFdirForms = (message: string) => {
  let locale = DEFAULT_LOCALE;
  if (typeof document !== "undefined") {
    locale = getLocaleFromCookie() ?? DEFAULT_LOCALE;
  }

  const formMessages = translations[locale] ?? {};

  return formMessages[message];
};

// Format message but use section.formatingValues as fallback for values
export const formatSectionMessage = (
  form: Form | FormSchema,
  section: FormSection,
  message: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  values?: Record<string, any>,
  fallback?: string,
): string => formatMessage(form, message, values ?? section.formatingValues ?? {}, fallback);

// Helper for formating the section title, uses section.formatingValues as well
export const formatSectionTitle = (
  form: Form | FormSchema,
  section: FormSection,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  values?: Record<string, any>,
  fallback?: string,
): string =>
  formatMessage(
    form,
    section?.title ?? "",
    values ?? section.formatingValues ?? {},
    fallback ?? section?.fallbacks?.title,
  );

export const formatSectionDescription = (
  form: Form | FormSchema,
  section: FormSection,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  values?: Record<string, any>,
  fallback?: string,
): string =>
  formatMessage(
    form,
    section?.description ?? "",
    values ?? section.formatingValues ?? {},
    fallback,
  );

export const formatPageTitle = (
  form: Form | FormSchema,
  page: FormPage | FormPageSchema,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  values?: Record<string, any>,
  fallback?: string,
): string => formatMessage(form, page.title, values ?? page.formatingValues ?? {}, fallback);
