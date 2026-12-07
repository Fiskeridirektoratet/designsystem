import { DeleteSmall } from "@fdir-react/components/assets/icons/base/Delete";
import { ButtonV1 } from "@fdir-react/components/buttons/ButtonV1";
import { Typography } from "@fdir-react/components/data-presentation/Typography";

import type { NavigationProps } from "../Form";
import type { Form } from "./form";
import type { FormPageSchema, FormSchema, FormState } from "./types";

import { allArrayPagesValid } from "../../utils/arrayPages";
import { formatMessage } from "../../utils/i18n";
import { getObjectPath, setObjectPath } from "../../utils/objectUtils";
import { FormPage } from "./form";
import { definePageDefaultValues, findNavigatablePageIndex, prefixSectionNames } from "./utils";

const addDynamicPage = (form: Form, basePage: FormPageSchema, index?: number): void => {
  const baseName = basePage.name;
  const headerPageName = `${baseName}.header`;
  const path = baseName.split(".");
  const currentFormState = form.formMethods?.watch() ?? {};
  const currentPageValues = getObjectPath(currentFormState, path, []) as unknown[];
  const newFormData = JSON.parse(JSON.stringify(currentFormState));
  const newPageValues = [...currentPageValues];

  let formPageIndex = form.pages.findIndex((p) => p.name === headerPageName);
  const newPage = definePageDefaultValues(basePage.sections ?? [], basePage, form, {}, {});

  if (index !== undefined) {
    newPageValues.splice(index + 1, 0, newPage);
    formPageIndex += index + 2;
  } else {
    newPageValues.push(newPage);
    formPageIndex += newPageValues.length;
  }

  setObjectPath(newFormData, path, newPageValues);

  if (form.onFormDataChange) {
    // Set page manually to not call onNavigate
    form.formStates.setPageIndex(formPageIndex);
    form.onFormDataChange(newFormData, form);
  }
};

const deleteDynamicPage = (form: Form, basePage: FormPageSchema, index: number): void => {
  const baseName = basePage.name;
  const pageName = `${baseName}.${index}`;
  const path = baseName.split(".");
  const currentFormState = form.formMethods?.watch() ?? {};
  const currentPageValues = getObjectPath(currentFormState, path, []) as unknown[];
  const newFormData = JSON.parse(JSON.stringify(currentFormState));
  const newPageValues = currentPageValues.filter((_, i) => i !== index);

  const formPageIndex = form.pages.findIndex((p) => p.name === pageName);
  const navigatePageIndex =
    findNavigatablePageIndex(form, formPageIndex, -1) ??
    (findNavigatablePageIndex(form, formPageIndex, 1) ?? formPageIndex) - 1;

  setObjectPath(newFormData, path, newPageValues);

  if (form.onFormDataChange) {
    // Set page manually to not call onNavigate
    form.formStates.setPageIndex(navigatePageIndex);
    form.onFormDataChange(newFormData, form);
  }
};

export const expandDynamicPage = (
  formSchema: FormSchema,
  page: FormPageSchema,
  formState: FormState,
): FormPage[] => {
  if (!page.dynamicArrayPage) {
    return [new FormPage(page, formSchema)];
  }

  const useLocalization = formSchema.useInternationalization ?? true;
  const pages: FormPage[] = [];
  const baseName = page.name;
  const path = baseName.split(".");
  const pageValues = getObjectPath(formState, path, []) as FormState[];
  const pageCount = Array.isArray(pageValues) ? pageValues.length : 1;

  const isHeaderPageValid = (_data: FormState, form: Form): boolean =>
    allArrayPagesValid(form, baseName);
  const subPageNames = [];

  for (let i = 0; i < pageCount; i += 1) {
    subPageNames.push(`${baseName}.${i}`);
  }

  const headerPage = new FormPage(
    {
      ...page,
      name: `${baseName}.header`,
      sections: [],
      navigatable: false,
      isHeaderPage: true,
      isPageValid: isHeaderPageValid,
      validateAfter: subPageNames,
    } as FormPageSchema,
    formSchema,
  );
  const addPageName = `${baseName}.add`;
  const addPageTitle = useLocalization
    ? `${page.title}.AddPage`
    : `${formatMessage(formSchema, "FdirForms.DynamicArrayPage.AddPagePrefix")} ${page.title.toLowerCase()}`;
  const addPage = new FormPage(
    {
      ...page,
      name: addPageName,
      title: addPageTitle,
      sections: [],
      isSubPage: true,
      isAddSubPage: true,
      navigatable: false,
      onNavigationClick: (form: Form) => addDynamicPage(form, page),
    } as FormPageSchema,
    formSchema,
  );

  pages.push(headerPage);

  for (let i = 0; i < pageCount; i += 1) {
    const pageName = `${baseName}.${i}`;
    const deleteOnClick = (form: Form) => deleteDynamicPage(form, page, i);

    const values = pageValues[i] ?? {};
    const pageIndexDisplay = (i + 1).toString();
    const formatingValues = {
      ...values,
      ...page.formatingValues,
      index: pageIndexDisplay,
    } as Record<string, string>;
    const defaultPageActionButton = ({ form }: NavigationProps) => (
      <ButtonV1
        negative
        iconLeft={false}
        icon={DeleteSmall}
        label={formatMessage(form, "FdirForms.DynamicArrayPage.DeleteActionButton")}
        onClick={() =>
          form.openModal({
            title: formatMessage(form, "FdirForms.DynamicArrayPage.DeleteModalTitle"),
            confirmLabel: formatMessage(form, "FdirForms.DynamicArrayPage.DeleteConfirmLabel"),
            cancelLabel: formatMessage(form, "FdirForms.DynamicArrayPage.DeleteCancelLabel"),
            children: (
              <Typography>
                {formatMessage(form, "FdirForms.DynamicArrayPage.DeleteModalContent")}
              </Typography>
            ),
            dangerousAction: true,
            onConfirm: () => deleteOnClick(form),
          })
        }
      />
    );
    const pageSections = prefixSectionNames(`${baseName}.${i}.`, page.sections ?? []);

    // Add section for adding another sub page
    pageSections.push({
      name: "addDynamicPageHeader",
      showOnSummary: false,
      input: {
        type: "block-header",
      },
    });
    if (useLocalization) {
      pageSections.push({
        name: "addDynamicPageAlert",
        title: `${page.title}.AddInfoTitle`,
        showOnSummary: false,
        input: {
          type: "alert",
          props: {
            content: formatMessage(formSchema, `${page.title}.AddInfoContent`),
          },
        },
      });
    }
    pageSections.push({
      name: "addDynamicPage",
      input: {
        type: "addDynamicPage",
        props: {
          addDynamicPage: (form: Form) => addDynamicPage(form, page, i),
          label: addPageTitle,
        },
      },
    });

    const dataPage = new FormPage(
      {
        ...page,
        name: pageName,
        title: useLocalization ? `${page.title}.SubPage` : `${page.title} ${pageIndexDisplay}`,
        sections: pageSections,
        isSubPage: true,
        formatingValues,
        pageActionButton: page.pageActionButton ?? defaultPageActionButton,
      } as FormPageSchema,
      formSchema,
    );

    pages.push(dataPage);
  }

  pages.push(addPage);

  return pages;
};

export const hasDynamicPageCountChanged = (
  form: Form,
  oldData: FormState,
  newData: FormState,
): boolean =>
  form?.schema?.pages?.some((page) => {
    if (!page.dynamicArrayPage) {
      return false;
    }

    const baseName = page.name;
    const path = baseName.split(".");

    const oldValue = getObjectPath(oldData, path, []);
    const newValue = getObjectPath(newData, path, []);

    if (!Array.isArray(oldValue) || !Array.isArray(newValue)) {
      return false;
    }

    return oldValue?.length !== newValue?.length;
  });
