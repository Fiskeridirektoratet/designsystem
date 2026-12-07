import { action } from "storybook/actions";

import type { FileListProps } from "./FormFileList";
import type { FileReference } from "./FormFileUpload";

export const fileDownloadUrl =
  "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

export const getFileDownloadUrl = () => fileDownloadUrl;

export const updateState = (key: string, value: FileReference[]) => {
  action(key)(value);
};

export const filesArray: FileReference[] = [
  { versionId: "boringFile1_id", originalname: "boringFile1.pdf", size: 1234 },
  { versionId: "awesomeFile_id", originalname: "awesomeFile.pdf", size: 1234 },
  { versionId: "boringFile2_id", originalname: "boringFile2.pdf", size: 1234 },
  {
    versionId: "what_i_did_on_my_holiday_id",
    originalname: "what_i_did_on_my_holiday.pdf",
    size: 123,
  },
  { versionId: "boringFile3_id", originalname: "boringFile3.pdf", size: 1234 },
  { versionId: "boringFile4_id", originalname: "boringFile4.pdf" },
  { versionId: "File_I_just_uploaded_id", originalname: "File_I_just_uploaded.mov", size: 1234 },
  {
    versionId: "additional_investigation_id",
    originalname:
      "Additional_investigation_may_involve_collecting_more_information_conducting_interviews_or_analyzing_data_to_uncover_new_insights_and_potential_solutions.mov",
    size: 1234,
  },
];

export const filesInProgressArray: FileListProps["progress"] = {
  hugeFileThatWillTakeForever: {
    uploadId: "1",
    name: "hugeFileThatWillTakeForever.txt",
    percent: 2,
    size: 1333333333337,
    abort: () => action("abort upload")("hugeFileThatWillTakeForever"),
  },
  uploadedFile1: {
    uploadId: "12",
    name: "File_I_just_uploaded.mov",
    fileId: "File_I_just_uploaded_id",
    percent: 100,
    size: 133337,
    completed: true,
    abort: () => action("abort upload")("uploadedFile1"),
  },
  uploadingFile1: {
    uploadId: "123",
    name: "File_I_am_uploading_1.exe",
    percent: 42,
    size: 133337,
    abort: () => action("abort upload")("uploadingFile1"),
  },
};
