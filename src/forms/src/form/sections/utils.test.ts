import { describe, expect, it, vi } from "vitest";

import { mockForm as form, mockPage as page } from "../../test/mockForm";
import { shouldRenderSection } from "./utils";

describe("shouldRenderSection", () => {
  const sectionDefaults = {
    name: "test",
    page,
  };
  const formState = {};

  it("should show section by default", () => {
    const section = { ...sectionDefaults, input: { type: "text" } };
    expect(shouldRenderSection({ section, form, formState })).toBeTruthy();
  });

  it("should show section by predicate function", () => {
    const showOn = vi.fn<() => boolean>().mockReturnValue(true);

    const section = { ...sectionDefaults, showOn, input: { type: "text" } };
    expect(shouldRenderSection({ section, form, formState })).toBeTruthy();
    expect(showOn).toHaveBeenCalledTimes(1);
  });
});
