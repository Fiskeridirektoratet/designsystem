export const findFirstFocusableElement = (element: HTMLElement): HTMLElement | null => {
  const focusableElements = element.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
  );

  return focusableElements.length > 0 ? focusableElements[0] : null;
};
