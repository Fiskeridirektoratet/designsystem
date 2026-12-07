import { useEffect, useState } from "react";

import type { FileReference } from "@fdir-react/index";

import clsx from "clsx";

import type SectionProps from "../../types";

import { getValidationForField } from "../../../../utils/validationUtils";
import { optionalSection } from "../../../sectionRegistry";
import FileUpload from "./FileUploadElement";

/**
 *
 * In order to list uploaded files,
 * references to those files must be added to the
 * section's part of the formState (formState[section.name]).
 * The section also needs functions to get a file's name and download url.
 * The functions should be defined in input.props
 *
 * types:
 * FileRef: whatever fits the use case
 * formState[section.name]: FileRef[]
 * getFileName: (file: FileRef) => string
 * getFileDownloadUrl: (file: FileRef) => string
 */
const FileUploadSection = ({
  form,
  section,
  subSections,
  sectionHelpers,
}: SectionProps): React.JSX.Element => {
  const { error, errorMessage } = getValidationForField(form, section);

  const [files, setFiles] = useState<FileReference[]>([]);
  const [atLeastOneFileHasBeenAdded, setAtLeastOneFileHasBeenAdded] = useState(false);

  useEffect(() => {
    setFiles(sectionHelpers?.getCustomValue([], section.name));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Setting custom value too early can cause loss of state.
    // This avoids needlessly re-setting the empty array in the load phase.
    if ((!files || files.length === 0) && !atLeastOneFileHasBeenAdded) {
      return;
    }

    sectionHelpers?.setCustomValue(files);
    if (!atLeastOneFileHasBeenAdded) {
      setAtLeastOneFileHasBeenAdded(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files, atLeastOneFileHasBeenAdded]);

  return (
    <div
      className={clsx("fdir-forms-section", "fdir-two-col__col-right-row", {
        "fdir-forms-section-optional": optionalSection(section),
      })}
    >
      <FileUpload
        form={form}
        setFiles={setFiles}
        name={section.name}
        label={section.title ?? ""}
        inputProps={section.input?.props ?? {}}
        files={sectionHelpers?.getCustomValue([], section.name)}
        validationError={error}
        validationErrorMessage={errorMessage}
      />
      {subSections}
    </div>
  );
};

export default FileUploadSection;
