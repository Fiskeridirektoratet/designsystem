const hasSessionStorage = (): boolean => typeof window !== "undefined";

export const getSessionItem = (key: string): string | null => {
  if (hasSessionStorage()) {
    return sessionStorage.getItem(key);
  }

  return null;
};

export const setSessionItem = (key: string, value: string): void => {
  if (hasSessionStorage()) {
    sessionStorage.setItem(key, value);
  }
};

export const removeSessionItem = (key: string): void => {
  if (hasSessionStorage()) {
    sessionStorage.removeItem(key);
  }
};

export const renameSessionItem = (oldKey: string, newKey: string) => {
  const value = getSessionItem(oldKey);

  if (value !== null) {
    setSessionItem(newKey, value);
  }

  removeSessionItem(oldKey);
};

const getCurrentPageIndexPersistenceKey = (formName: string) =>
  `fdir-forms-current-page-index-${formName}`;

/**
 * Util for setting currentPageIndex in session storage.
 * Executed on page navigation. Used to keep track of current page index in form, for persistance across page reloads.
 */
export const setCurrentPageIndex = (formName: string, pageIndex: number): void => {
  setSessionItem(getCurrentPageIndexPersistenceKey(formName), pageIndex.toString());
};

/**
 * Util for clearing currentPageIndex in session storage.
 */
export const clearCurrentPageIndex = (formName: string): void => {
  removeSessionItem(getCurrentPageIndexPersistenceKey(formName));
};

/**
 * Util for fetching currentPageIndex from session storage. If it does not exist, fall back to form initial page index.
 * The state is set by navigation buttons in form. Both "next" and "previous" buttons, and the NavigationTabs.
 */
export const getCurrentPageIndex = (
  formName: string,
  allowPageIndexPersistence: boolean | undefined,
): number | null => {
  if (allowPageIndexPersistence === false) {
    return null;
  }
  const id = `fdir-forms-current-page-index-${formName}`;
  const currentIndex = getSessionItem(id);
  return currentIndex ? parseInt(currentIndex, 10) : null;
};
