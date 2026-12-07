import mime from "mime";

// Return file extension without leading .
export const getFileExtention = (filename: string): string => {
  const parts = filename.split(".");

  if (parts.length >= 2) {
    return parts.at(-1) ?? "";
  }

  return "";
};

// Check if file extension matches allowed with or without leading .
export const fileExtensionCheck = (filename: string, allowed: string): boolean => {
  const fileExtension = getFileExtention(filename);

  return fileExtension === allowed.replace(".", "");
};

// Check if mimetype matches, allowed wildcards such as image/*
export const mimeTypeCheck = (filename: string, allowed: string): boolean => {
  // Resolve our filename into mime type and see if it matches
  const fileExtension = getFileExtention(filename);
  const fileMimeType = mime.getType(fileExtension);

  if (fileMimeType === allowed) {
    return true;
  }

  // Resolve expected mime type into extension and see if it matches
  const expectedExtention = mime.getExtension(allowed);

  if (expectedExtention && fileExtensionCheck(fileExtension, expectedExtention)) {
    return true;
  }

  // Check for wildcards
  if (fileMimeType) {
    const fileMimeParts = fileMimeType.split("/");
    const allowedParts = allowed.split("/");

    if (allowedParts[1] === "*" && fileMimeParts[0] === allowedParts[0]) {
      return true;
    }
  }

  return false;
};
