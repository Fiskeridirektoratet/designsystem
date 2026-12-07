export const sedimentTypes = [
  { label: "Grus", value: "gravel" },
  { label: "Leire", value: "clay" },
  { label: "Sand", value: "sand" },
  { label: "Silt", value: "silt" },
  { label: "Skjellsand", value: "shellSand" },
];

export const siteOptions = [
  {
    label: "Bergen (1001)",
    value: "Bergen (1001)",
    useInternationalisation: false,
  },
  {
    label: "Oslo (1002)",
    value: "Oslo (1002)",
    useInternationalisation: false,
  },
  {
    label: "Trondheim (1003)",
    value: "Trondheim (1003)",
    useInternationalisation: false,
  },
  {
    label: "Stavanger (1004)",
    value: "Stavanger (1004)",
    useInternationalisation: false,
  },
  {
    label: "Tromsø (1005)",
    value: "Tromsø (1005)",
    useInternationalisation: false,
  },
];

export const licenseeOptions = [
  {
    label: "Aqua Marine AS",
    value: "912345678",
    useInternationalisation: false,
  },
  {
    label: "Nordic Seafood AS",
    value: "923456789",
    useInternationalisation: false,
  },
  {
    label: "Blue Ocean Solutions AS",
    value: "934567890",
    useInternationalisation: false,
  },
  {
    label: "Vestfjord Oppdrett AS",
    value: "945678901",
    useInternationalisation: false,
  },
  {
    label: "Fjord Miljø Konsult AS",
    value: "956789012",
    useInternationalisation: false,
  },
];

const YES_OPTION = "yes";
const NO_OPTION = "no";

export const yesNoOptions = [
  {
    value: YES_OPTION,
    label: "Ja",
  },
  {
    value: NO_OPTION,
    label: "Nei",
  },
];

export interface FileUploadResult {
  name: string;
  itemId: number;
  filename: string;
  originalname: string;
  versionId: number;
  fileId: number;
  size?: number;
}

let nextFakeFileId = 1;

export const customUploadFunc = async (data: FormData): Promise<FileUploadResult> => {
  await new Promise((resolve) => setTimeout(resolve, 600));

  const uploadedFile = data.get("file");

  const file =
    uploadedFile instanceof File
      ? uploadedFile
      : Array.from(data.values()).find((value): value is File => value instanceof File);

  if (!file) {
    throw new Error("Ingen fil ble funnet i FormData");
  }

  const fakeId = nextFakeFileId++;

  return {
    name: file.name,
    filename: file.name,
    originalname: file.name,
    itemId: fakeId,
    fileId: fakeId,
    versionId: fakeId,
    size: file.size,
  };
};

export const customSuccessHandler = (
  files: File[],
  res: Record<string, unknown>,
): Record<string, unknown> => {
  const uploadedFile = files[0];

  if (!uploadedFile) {
    return res;
  }

  const itemId = typeof res.itemId === "number" ? res.itemId : nextFakeFileId++;

  return {
    ...res,
    name: uploadedFile.name,
    filename: uploadedFile.name,
    originalname: uploadedFile.name,
    size: uploadedFile.size,
    itemId,
    fileId: itemId,
    versionId: itemId,
  };
};

export const customDeleteFile = (
  fileToDelete: Record<string, unknown>,
  allFiles: Record<string, unknown>[],
): Record<string, unknown>[] => allFiles.filter((file) => file.fileId !== fileToDelete.fileId);

export const customGetFileName = (file: Record<string, unknown>): string => {
  const filename = file.filename ?? file.originalname ?? file.fileName;

  return typeof filename === "string" ? filename : "";
};

export const customDownloadUrl = (file: Record<string, unknown>): string => {
  const filename = customGetFileName(file);

  return `data:text/plain;charset=utf-8,${encodeURIComponent(`Storybook mock file: ${filename}`)}`;
};

export const maxReportDate = new Date();
maxReportDate.setHours(23, 59, 59, 59);
