import { describe, expect, it } from "vitest";

import { setObjectPath, getObjectPath, parseIntegerPart, getElementId } from "./objectUtils";

/* Jest test for the parseIntegerPart function */
describe("parseIntegerPart", () => {
  it("Should return number, if given value is number-like string or number.", () => {
    expect(parseIntegerPart("1")).toBe(1);
    expect(parseIntegerPart(1)).toBe(1);
    expect(parseIntegerPart("123")).toBe(123);
  });

  it("Should return undefined if given value is not parseable to number.", () => {
    expect(parseIntegerPart("")).toBeUndefined();
    expect(parseIntegerPart("a")).toBeUndefined();
    expect(parseIntegerPart("1.2")).toBeUndefined();
    expect(parseIntegerPart("1.2.3")).toBeUndefined();
    expect(parseIntegerPart("1.test")).toBeUndefined();
    expect(parseIntegerPart("0test")).toBeUndefined();
    expect(parseIntegerPart(" 123")).toBe(undefined);
  });
});

/* Jest test for the getObjectPath function */
describe("getObjectPath", () => {
  const testData: Record<string, unknown> = {
    key1: "value1",
    key2: 2,
    key3: true,
    key4: null,
    key5: { key6: "nestedValue" },
    nested1: { nested2: { nested3: { nested4: "nestedValue4" } } },
    array1: [
      "arrayValue1",
      "arrayValue2",
      ["nestedArrayValue1", { nestedArrayKey: "arrayObjectValue1" }],
    ],
  };

  it("Should return value of unknown type, at position of the key specified in path.", () => {
    expect(getObjectPath(testData, ["key1"], "unknown")).toBe("value1");
    expect(getObjectPath(testData, ["key2"], "unknown")).toBe(2);
    expect(getObjectPath(testData, ["key3"], "unknown")).toBe(true);
    expect(getObjectPath(testData, ["key4"], "unknown")).toBe(null);
  });

  it("Should find and return unknown nested data, if paths list contains more than one key (key1.key2.key3).", () => {
    expect(getObjectPath(testData, ["key5", "key6"], "unknown")).toBe("nestedValue");
    expect(getObjectPath(testData, ["nested1", "nested2", "nested3", "nested4"], "unknown")).toBe(
      "nestedValue4",
    );
  });

  it("Should return fallback value if key does not exist in data.", () => {
    expect(getObjectPath(testData, ["key"], "unknown")).toBe("unknown");
    expect(getObjectPath(testData, ["nested1", "nested2", "nested3", "key1"], "unknown")).toBe(
      "unknown",
    );
  });

  it("Should return value in array", () => {
    expect(getObjectPath(testData, ["array1", "0"], "unknown")).toBe("arrayValue1");
  });

  it("Should return fallback value in array", () => {
    expect(getObjectPath(testData, ["array1", "7"], "unknown")).toBe("unknown");
  });

  it("Should return value in nested array", () => {
    expect(getObjectPath(testData, ["array1", "2", "0"], "unknown")).toBe("nestedArrayValue1");
  });

  it("Should return value in nested array and object mix", () => {
    expect(getObjectPath(testData, ["array1", "2", "1", "nestedArrayKey"], "unknown")).toBe(
      "arrayObjectValue1",
    );
  });
});

/* Jest test for setObjectPath function */
describe("setObjectPath", () => {
  it("Should insert value, based on path (keys), into the data object at the specified path, and return true since it did insert.", () => {
    const data = {};
    const path = ["a", "b", "c"];
    const value = "test";

    const result = setObjectPath(data, path, value, true);

    expect(result).toBe(true);
    expect(data).toEqual({ a: { b: { c: "test" } } });
  });

  it("Should not insert value into data, based on given path (keys), and return false since it did not insert.", () => {
    const data = {};
    const path = ["a", "b", "c"];
    const value = "test";

    const result = setObjectPath(data, path, value);

    expect(result).toBe(false);
    expect(data).toEqual({});
  });

  it("Should keep existing data if we dont insert.", () => {
    const data = { thing: 1 };
    const path = ["a", "b", "c"];
    const value = "test";

    const result = setObjectPath(data, path, value);

    expect(result).toBe(false);
    expect(data).toEqual({ thing: 1 });
  });

  it("Should also keep the existing data even if we insert.", () => {
    const data = { thing: 1 };
    const path = ["a", "b", "c"];
    const value = "test";

    const result = setObjectPath(data, path, value, true);

    expect(result).toBe(true);
    expect(data).toEqual({ thing: 1, a: { b: { c: "test" } } });
  });

  it("Should insert into array paths", () => {
    const data = {};
    const path = ["array", "0"];
    const value = "test";

    const result = setObjectPath(data, path, value, true);

    expect(result).toBe(true);
    expect(data).toEqual({ array: ["test"] });
  });

  it("Should insert into array paths if we dont insert", () => {
    const data = {};
    const path = ["array", "0"];
    const value = "test";

    const result = setObjectPath(data, path, value);

    expect(result).toBe(false);
    expect(data).toEqual({});
  });

  it("Should insert into array paths with no previous array data", () => {
    const data = {};
    const path = ["array", "3"];
    const value = "test";

    const result = setObjectPath(data, path, value, true);

    expect(result).toBe(true);
    expect(data).toEqual({ array: [undefined, undefined, undefined, "test"] });
  });

  it("Should insert into mixed array object paths", () => {
    const data = {};
    const path = ["array", "0", "foo", "0", "bar"];
    const value = "test";

    const result = setObjectPath(data, path, value, true);

    expect(result).toBe(true);
    expect(data).toEqual({ array: [{ foo: [{ bar: "test" }] }] });
  });
});

describe("getElementId", () => {
  it("Should concat two strings to match elementId format.", () => {
    expect(getElementId("input", "test")).toBe("input-test");
  });
});
