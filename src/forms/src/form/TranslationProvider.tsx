import { IntlProvider } from "react-intl";

import type { Form, FormSchema } from "..";

import { getLocaleTranslation } from "../utils/i18n";

interface translationProviderProps {
  children: React.JSX.Element;
  form: Form | FormSchema;
}

const TranslationProvider = ({ form, children }: translationProviderProps) => {
  const messages = getLocaleTranslation(form);

  return (
    <IntlProvider locale="nb" messages={messages}>
      {children}
    </IntlProvider>
  );
};

export default TranslationProvider;
