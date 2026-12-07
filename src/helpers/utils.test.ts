import { expect, it } from "vitest";

import { sanitizeId } from "./utils";

it("should sanitize ids so they do not contain dots", () => {
  expect(sanitizeId(".h.e.i.")).toEqual("_h_e_i_");
});
