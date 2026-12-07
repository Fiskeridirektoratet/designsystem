import React, { useState, useEffect, forwardRef, useImperativeHandle, useRef } from "react";

import type { ModalHandles } from "@fdir-react/index";

import { Modal, Typography } from "@fdir-react/index";

import type { NavigationProps } from "./Form";
import type { Form } from "./structure";

import { formatMessage } from "../utils/i18n";
import FormView from "./Form";
import TranslationProvider from "./TranslationProvider";

interface ModalFormProps {
  form: Form;
  requiredFieldsInstructions?: boolean;
  closeOnSubmit?: boolean;
  dangerousAction?: boolean;
  cancelLabel?: string;
}

const ModalForm: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<ModalFormProps> & React.RefAttributes<ModalHandles>
> = forwardRef((props: ModalFormProps, ref) => {
  const { form, closeOnSubmit, dangerousAction, cancelLabel, requiredFieldsInstructions } = props;
  const [canSubmit, setCanSubmit] = useState<boolean>(form.canSubmitForm());
  const [validPages, setValidPages] = useState<Record<string, boolean>>({});

  // We need to know which pages are valid to enable/disable the confirm button
  const formProps = {
    ...props,
    showNavButtons: false,
    externalStates: {
      validPages,
      setValidPages,
    },
  };

  let navigationProps: NavigationProps | null | undefined;
  const pages = formProps.form.pages;

  // Track navigation props through content footer
  if (pages.length > 0) {
    const origFormContentFooter = pages[0].formContentFooter;

    pages[0].formContentFooter = (navProps: NavigationProps) => {
      navigationProps = navProps;

      if (origFormContentFooter) {
        return origFormContentFooter(navProps);
      }

      return <div />;
    };
  }

  useEffect(() => {
    setCanSubmit(form.canSubmitForm());
  }, [validPages, form]);

  const formTitle = formatMessage(form, form.title, form.formatingValues);
  const submitLabel = formatMessage(form, form.finalSubmitLabel ?? "FdirForms.Navigation.Submit");

  const modalRef = useRef<ModalHandles>(null);

  useImperativeHandle(ref, () => ({
    showModal: () => {
      modalRef.current?.showModal();
    },
    close: () => {
      modalRef.current?.close();
    },
    scrollTo: (x: number, y: number) => {
      modalRef.current?.scrollTo(x, y);
    },
  }));

  const handleConfirm = () => {
    if (canSubmit) {
      void form.submitForm();

      if (closeOnSubmit ?? true) {
        modalRef.current?.close();
      }
    } else {
      navigationProps?.showAllValidators();
      navigationProps?.scrollToFirstError();
    }
  };

  const disableSubmit = !form.allowSubmission;

  const requiredFieldsLabel = requiredFieldsInstructions && (
    <Typography variant="body" className="fdir-two-col__header-instructions" key={form.name}>
      {formatMessage(form, form.requiredFieldsLabelOverride ?? "FdirForms.MandatoryFieldsMark")}
    </Typography>
  );

  return (
    <Modal
      {...props}
      ref={modalRef}
      onConfirm={handleConfirm}
      title={formTitle}
      confirmLabel={submitLabel}
      noContentPadding
      dangerousAction={dangerousAction}
      cancelLabel={cancelLabel}
      disableConfirmButton={disableSubmit}
    >
      <div className="fdir-forms-modal-padding">
        {requiredFieldsLabel}
        <FormView {...formProps} />
      </div>
    </Modal>
  );
});

// Prevents issues using translations in the ModalForm element
const ModalFormWrapper: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<ModalFormProps> & React.RefAttributes<ModalHandles>
> = forwardRef((props: ModalFormProps, ref): React.JSX.Element => {
  const formRef = useRef<ModalHandles>(null);

  useImperativeHandle(ref, () => ({
    showModal: () => {
      formRef.current?.showModal();
    },
    close: () => {
      formRef.current?.close();
    },
    scrollTo: (x: number, y: number) => {
      formRef.current?.scrollTo(x, y);
    },
  }));

  return (
    <TranslationProvider form={props.form}>
      <ModalForm {...props} ref={formRef} />
    </TranslationProvider>
  );
});

export default ModalFormWrapper;
