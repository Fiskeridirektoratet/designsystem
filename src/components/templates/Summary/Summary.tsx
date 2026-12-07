import { useRef, useState } from "react";
import type { ReactElement, ReactNode } from "react";

import type { ModalHandles } from "@fdir-react/components/feedback";
import type { SummaryHeadingLevel } from "@fdir-react/components/templates/Summary/components/SummaryHeader";
import type { SummaryFile } from "@fdir-react/components/templates/Summary/components/SummaryRow";
import type { FormPageFeedback } from "@fdir-react/forms/src/form/structure";

import { DeleteSmall, EditSmall, NoticeSmall } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import { SummaryNotice } from "@fdir-react/components/templates";
import { FormSummaryDeletePageFeedbackModal } from "@fdir-react/components/templates/FormSummary/components/FormSummaryDeletePageFeedbackModal";
import { FormSummaryPageFeedbackModal } from "@fdir-react/components/templates/FormSummary/components/FormSummaryPageFeedbackModal";
import { SummaryHeader } from "@fdir-react/components/templates/Summary/components/SummaryHeader";
import clsx from "clsx";

export type SummaryFileOrReactNode = SummaryFile | ReactNode;

export interface SummaryProps {
  /** Optional custom label for edit button */
  editBtnLabel?: string;
  /** Optionally render "Edit" button on header */
  editBtnEvent?: () => void;
  /** Optionally render delete button on header */
  deleteBtnEvent?: () => void;
  /** Optionally supplement header with another button/ReactNode. Will not render if missing title. */
  headerButton?: ReactNode;
  /** Optionally supplement headingLevel */
  headingLevel?: SummaryHeadingLevel;
  /** Optionally supplement classnames */
  classname?: string;
  /** Optional ReactNode title. Will not render header if missing title. */
  title?: ReactNode;
  /** Activate collapsable-styling. No effect if missing title. */
  isCollapsable?: boolean;
  rows: ReactNode;
  feedback?: FormPageFeedback;
}

/** DTO props must be formatted per implementation. */
export interface SummaryPropsWithKey extends SummaryProps {
  key: string;
}

export const Summary = (props: SummaryProps): ReactElement => {
  const {
    rows,
    title,
    editBtnLabel,
    editBtnEvent,
    deleteBtnEvent,
    headerButton,
    classname,
    isCollapsable,
    headingLevel,
    feedback,
  } = props;
  const [isCollapsed, setCollapsed] = useState(isCollapsable);
  const editFeedbackModalRef = useRef<ModalHandles>(null);
  const deleteFeedbackModalRef = useRef<ModalHandles>(null);

  const className = clsx(
    "fdir-summary",
    classname,
    { collapsable: title && isCollapsable },
    { collapsed: isCollapsed },
  );

  const toggleCollapse = () => {
    setCollapsed(!isCollapsed);
    return isCollapsed;
  };

  let showFeedbackModal: (() => void) | undefined;
  let showDeleteFeedbackModal: (() => void) | undefined;
  if (feedback?.onChange) {
    showFeedbackModal = () => {
      editFeedbackModalRef.current?.showModal();
    };
    showDeleteFeedbackModal = () => {
      deleteFeedbackModalRef.current?.showModal();
    };
  }

  const feedbacks = [];

  const getActions = () => {
    const actions = [];

    if (feedback?.onEditClickOverride || showFeedbackModal) {
      actions.push(
        <ButtonV1
          label="Rediger"
          icon={EditSmall}
          iconLeft={false}
          onClick={feedback?.onEditClickOverride ?? showFeedbackModal}
        />,
      );
    }

    if (feedback?.onDeleteClickOverride || showDeleteFeedbackModal) {
      actions.push(
        <ButtonV1
          icon={DeleteSmall}
          onClick={feedback?.onDeleteClickOverride ?? showDeleteFeedbackModal}
        />,
      );
    }

    return actions.length ? actions : undefined;
  };

  if (feedback?.value !== undefined && feedback.value.length > 0) {
    feedbacks.push(
      <SummaryNotice
        key="summary-page-notice-section"
        title={feedback?.title ?? "Merknad til søker"}
        description={feedback.value}
        type={feedback?.type ?? "error"}
        icon={NoticeSmall}
        actions={getActions()}
        headerInfo={feedback?.headerInfo}
      />,
    );
  }

  if (feedback?.oldValue !== undefined && feedback.oldValue.length > 0) {
    feedbacks.push(
      <SummaryNotice
        key="summary-page-notice-section-old"
        title={feedback.title ?? "Merknad til søker"}
        description={feedback.oldValue}
        headerInfo={feedback.oldValueTime ?? ""}
        type={feedback?.type ?? "warn"}
        icon={NoticeSmall}
      />,
    );
  }

  const allRows = <>{...feedbacks}
    {rows}</>;

  return rows ? (
    <>
      {feedback?.onChange && (
        <>
          <FormSummaryPageFeedbackModal
            refObject={editFeedbackModalRef}
            value={feedback.value ?? ""}
            setValue={feedback.onChange}
            close={() => editFeedbackModalRef.current?.close()}
            title={feedback?.title}
          />
          <FormSummaryDeletePageFeedbackModal
            refObject={deleteFeedbackModalRef}
            value={feedback.value ?? ""}
            setValue={feedback.onChange}
            close={() => deleteFeedbackModalRef.current?.close()}
          />
        </>
      )}
      <div className={className}>
        <SummaryHeader
          title={title}
          button={headerButton}
          editBtnLabel={
            (feedback?.onEditClickOverride || showFeedbackModal) && !feedback?.value
              ? "Merknad"
              : editBtnLabel
          }
          editBtnEvent={
            (feedback?.onEditClickOverride || showFeedbackModal) && !feedback?.value
              ? (feedback?.onEditClickOverride ?? showFeedbackModal)
              : editBtnEvent
          }
          deleteBtnEvent={deleteBtnEvent}
          toggleCollapse={isCollapsable ? toggleCollapse : undefined}
          headingLevel={headingLevel}
        />
        {title && isCollapsable ? (
          <div className="fdir-summary_collapse_container">{allRows}</div>
        ) : (
          allRows
        )}
      </div>
    </>
  ) : (
    <div />
  );
};
