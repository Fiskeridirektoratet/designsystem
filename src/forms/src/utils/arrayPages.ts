// Utils for array based pages
// Array pages refering to manually setting up an array index per page

import type { Form } from "../form/structure/form";

// Checks if all pages prefixed with basePageName is valid
// By default this only checks numbered pages, for example prefix.0, prefix.1, but not prefix.somePage
export const allArrayPagesValid = (form: Form, basePageName: string, numberedOnly = true) => {
  const { validPages } = form.formStates;
  const relevantPages = form.pages.filter((page) => {
    const numberedPagesRegex = `${basePageName}\\.\\d+`;
    const allPagesRegex = `${basePageName}\\.`;
    const regex = new RegExp(numberedOnly ? numberedPagesRegex : allPagesRegex);

    return page.name.match(regex);
  });

  return relevantPages.every((page) => validPages[page.name] || !page.navigatable);
};
