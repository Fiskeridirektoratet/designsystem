import { expect, it } from "vitest";

import { formatTimeValue } from "./timeValueFormatterUtil";

it("Should format time values to a standard hh:mm:ss (or hh:mm) string format", async () => {
  expect(formatTimeValue("7:7", false)).toBe("07:07");
  expect(formatTimeValue("7:7:7", false)).toBe("07:07");
  expect(formatTimeValue("7:7:7", true)).toBe("07:07:07");
  expect(formatTimeValue("7:23:7", false)).toBe("07:23");
  expect(formatTimeValue("7:23:7", true)).toBe("07:23:07");
  expect(formatTimeValue("11:0:7", true)).toBe("11:00:07");
  expect(formatTimeValue("11:23", true)).toBe("11:23:00");
  expect(formatTimeValue("1:1", true)).toBe("01:01:00");
  expect(formatTimeValue("", true)).toBe("");
  expect(formatTimeValue("", false)).toBe("");
});
