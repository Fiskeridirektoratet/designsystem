import type { SummaryFileOrReactNode } from "@fdir-react/index";

import { SummaryRow } from "@fdir-react/index";

import type { AnySummarySectionProps, SummaryFileSectionProps } from "../types";

import { getObjectPath } from "../../../utils/objectUtils";

const SummaryFileSection = (props: AnySummarySectionProps): React.JSX.Element => {
  const { formState, section, key } = props as SummaryFileSectionProps;
  const path = section.name.split(".");
  const rowValue = getObjectPath(formState, path, "") as unknown[];

  const { getFileDownloadUrl, getFileName, getAnchorElement } = section.input.props;

  const renderFile = (fr: unknown, i: number): SummaryFileOrReactNode => {
    const name = getFileName ? getFileName(fr) : "filnavn_mangler";
    const downloadUrl = getFileDownloadUrl ? getFileDownloadUrl(fr) : "";

    const fileDownloadElement = getAnchorElement ? getAnchorElement(fr, true) : undefined;
    if (fileDownloadElement) {
      return fileDownloadElement;
    }

    return { key: `file-${i}-${name}-${downloadUrl}`, name, downloadUrl };
  };

  const label = section.title ?? section.name ?? "fileUploadFieldNoTitle";
  const files = Array.isArray(rowValue) ? rowValue.map(renderFile) : [renderFile(rowValue, 0)];

  return <SummaryRow key={key ?? `${label}-files`} {...{ label, files }} />;
};

export default SummaryFileSection;
