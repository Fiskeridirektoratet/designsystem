import type { ReactNode } from "react";
import React, { useRef, useState } from "react";

import type { SummaryFileOrReactNode } from "@fdir-react/components/templates";

import { Download } from "@fdir-react/components/assets/icons/base";
import { ButtonV1 } from "@fdir-react/components/buttons";
import useWidthEffect from "@fdir-react/hooks/useWidthEffect";
import clsx from "clsx";

import { SummaryHighlight } from "./SummaryHighlight";

const isReactElement = (fileOrElement: SummaryFileOrReactNode): fileOrElement is ReactNode =>
  React.isValidElement(fileOrElement);
export interface SummaryFile {
  name: string;
  downloadUrl: string;
}
export interface SummaryRowType {
  label: string | ReactNode;
  labelSuffix?: string;
  detail?: string | ReactNode;
  text?: string | ReactNode;
  files?: SummaryFileOrReactNode[];
  map?: ReactNode;
}
export const SummaryRow = ({ label, labelSuffix, detail, text, files, map }: SummaryRowType) => {
  const [fontWeight, setFontWeight] = useState(detail ? "600" : "normal");
  const [paddingAmount, setPaddingAmount] = useState("0px");
  const elementTextRef = useRef<HTMLDivElement>(null);

  let boldWidth = 0;
  let normalWidth = 0;
  const adjustPaddingBasedOnWidth = () => {
    let parentWidth = null;
    if (typeof text === "string") {
      const canvas = document.createElement("canvas");
      const ctx = canvas?.getContext("2d");
      if (ctx && elementTextRef.current) {
        const elementText = elementTextRef.current;
        const parent = elementText.parentNode as HTMLElement;
        if (parent) {
          const parentStyle = window.getComputedStyle(parent);
          const paddingLeft = parseFloat(parentStyle.paddingLeft) || 0;
          const paddingRight = parseFloat(parentStyle.paddingRight) || 0;
          parentWidth = parent.offsetWidth - paddingLeft - paddingRight;
        }
        const computedStyle = window.getComputedStyle(elementText);
        const fontFamily = computedStyle.getPropertyValue("font-family");
        const fontSize = computedStyle.getPropertyValue("font-size");
        ctx.font = `normal 600 ${fontSize} ${fontFamily}`;
        boldWidth = ctx.measureText(text).width;
        ctx.font = `normal 400 ${fontSize} ${fontFamily}`;
        normalWidth = ctx.measureText(text).width;
      }
    }
    if (parentWidth) {
      if (normalWidth > parentWidth) {
        setPaddingAmount("0px");
        setFontWeight("normal");
      } else if (boldWidth <= parentWidth) {
        setPaddingAmount("0px");
        setFontWeight("600");
      } else {
        setPaddingAmount(`${boldWidth - normalWidth}px`);
        setFontWeight("normal");
      }
    }
  };

  useWidthEffect(() => adjustPaddingBasedOnWidth(), [elementTextRef]);
  const renderFile = (file: SummaryFileOrReactNode, i: number) => {
    if (isReactElement(file)) {
      return file;
    }
    return file.downloadUrl ? (
      <span key={`${file.name}-${i}`} className="fdir-summary_summary-row_lower-content_file">
        <a
          className="fdir-summary_summary-row_lower-content_file-name"
          href={file.downloadUrl}
          download={file.name}
          aria-label={`Last ned fil: ${file.name}`}
        >
          {file.name}
        </a>
        <ButtonV1
          href={file.downloadUrl}
          download={file.name}
          icon={Download}
          ariaProps={{ "aria-label": `Last ned fil: ${file.name}` }}
        />
      </span>
    ) : (
      <span
        key={`${file.name}-${i}`}
        className="fdir-summary_summary-row_lower-content_file-name_no-download-url"
      >
        {file.name}
      </span>
    );
  };
  return (
    <div
      className={clsx(
        "fdir-summary_summary-row",
        "fdir-summary_summary-row_show-diff-background",
        "fdir-summary_summary-row_last-child-diff-found",
      )}
    >
      <SummaryHighlight />
      <div
        className={clsx("fdir-summary_summary-row_upper-content", {
          "fdir-summary_summary-row_upper-content_has-lower-content": text || files || map,
        })}
      >
        <span className="fdir-summary_summary-row_upper-content_label">
          {label}
          {labelSuffix && (
            <span className="fdir-summary_summary-row_upper-content_label-suffix">
              {labelSuffix}
            </span>
          )}
        </span>
        {detail && <span className="fdir-summary_summary-row_upper-content_detail">{detail}</span>}
        {text && !detail && (
          <span
            ref={elementTextRef}
            className="fdir-summary_summary-row_lower-content_only-text"
            style={{ fontWeight, paddingRight: paddingAmount }}
          >
            {text}
          </span>
        )}
      </div>
      {((text && detail) || files || map) && (
        <div className="fdir-summary_summary-row_lower-content">
          {text && detail && (
            <span className="fdir-summary_summary-row_lower-content_text">{text}</span>
          )}
          {files && (
            <span className="fdir-summary_summary-row_lower-content_files">
              {files.map(renderFile)}
            </span>
          )}
          {map && <span className="fdir-summary_summary-row_lower-content_map">{map}</span>}
        </div>
      )}
    </div>
  );
};
