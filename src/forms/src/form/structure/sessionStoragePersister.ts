import type { FormSessionPersister, FormState } from "./types";
import type { PersistenceFormType } from "./utils";

import { getSessionItem, removeSessionItem, setSessionItem } from "../../utils/sessionStorage";
import { useSessionPersistence } from "./utils";

const getFormPersistenceKey = (form: PersistenceFormType): string => {
  if (!useSessionPersistence(form)) {
    return "";
  }

  const formName = typeof form === "string" ? form : form.name;

  return `fdir-forms-${formName}`;
};

export const getSessionStoragePersister = (): FormSessionPersister => {
  const persister: FormSessionPersister = {
    getPersistedData: (form?: PersistenceFormType) =>
      form && JSON.parse(getSessionItem(getFormPersistenceKey(form)) ?? "{}"),
    setPersistedData: (data: FormState, form?: PersistenceFormType) =>
      form && setSessionItem(getFormPersistenceKey(form), JSON.stringify(data)),
    resetPersistedData: (form?: PersistenceFormType) =>
      form && removeSessionItem(getFormPersistenceKey(form)),
  };

  return persister;
};
