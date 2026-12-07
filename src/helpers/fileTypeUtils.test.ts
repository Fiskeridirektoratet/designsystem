import { describe, expect, it } from "vitest";

import { fileExtensionCheck, getFileExtention, mimeTypeCheck } from "./fileTypeUtils";

describe("getFileExtension", () => {
  it("File extension should be correct", () => {
    expect(getFileExtention("test.png")).toBe("png");
    expect(getFileExtention("double.dot.pdf")).toBe("pdf");
    expect(getFileExtention("no_extension")).toBe("");
  });
});

describe("fileExtensionCheck", () => {
  it("File extension should be correct", () => {
    expect(fileExtensionCheck("test.png", "png")).toBe(true);
    expect(fileExtensionCheck("test.png", ".png")).toBe(true);
    expect(fileExtensionCheck("double.dot.pdf", "pdf")).toBe(true);
    expect(fileExtensionCheck("no_extension", "")).toBe(true);
  });
});

describe("mimeTypeCheck", () => {
  it("Mime type should be correct", () => {
    expect(mimeTypeCheck("test.pdf", "application/pdf")).toBe(true);
    expect(
      mimeTypeCheck(
        "test.docx",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ),
    ).toBe(true);

    expect(mimeTypeCheck("test.png", "image/png")).toBe(true);
    expect(mimeTypeCheck("test.jpg", "image/jpeg")).toBe(true);
    expect(mimeTypeCheck("test.jpeg", "image/jpeg")).toBe(true);
  });

  it("Mime type wildcard check", () => {
    expect(mimeTypeCheck("test.png", "image/*")).toBe(true);
    expect(mimeTypeCheck("test.jpg", "image/*")).toBe(true);
    expect(mimeTypeCheck("test.jpeg", "image/*")).toBe(true);
    expect(mimeTypeCheck("test.pdf", "image/*")).toBe(false);
  });
});
