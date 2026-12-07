import { describe, expect, it } from "vitest";

import {
  parseNumber,
  numberRegexValidator,
  positiveNumberRegexValidator,
  integerRegexValidator,
  positiveIntegerRegexValidator,
} from "./numberFieldValidators";

describe("Number parsing", () => {
  it("Positive integer", () => {
    const parsed1 = parseNumber("32");
    const parsed2 = parseNumber("302");

    expect(parsed1).toBe(32);
    expect(parsed2).toBe(302);
  });

  it("Positive float", () => {
    const parsed1 = parseNumber("32.3");
    const parsed2 = parseNumber("302.634");
    const parsed3 = parseNumber("32,3");
    const parsed4 = parseNumber("302,634");

    expect(parsed1).toBe(32.3);
    expect(parsed2).toBe(302.634);
    expect(parsed3).toBe(32.3);
    expect(parsed4).toBe(302.634);
  });

  it("Negative integer", () => {
    const parsed1 = parseNumber("-32");
    const parsed2 = parseNumber("-302");

    expect(parsed1).toBe(-32);
    expect(parsed2).toBe(-302);
  });

  it("Negative float", () => {
    const parsed1 = parseNumber("-32.2");
    const parsed2 = parseNumber("-302.634");
    const parsed3 = parseNumber("-32,2");
    const parsed4 = parseNumber("-302,634");

    expect(parsed1).toBe(-32.2);
    expect(parsed2).toBe(-302.634);
    expect(parsed3).toBe(-32.2);
    expect(parsed4).toBe(-302.634);
  });

  it("Edgecases", () => {
    const parsed1 = parseNumber("-");
    const parsed2 = parseNumber("32.");
    const parsed3 = parseNumber("-32.");

    expect(parsed1).toBeNull();
    expect(parsed2).toBe(32);
    expect(parsed3).toBe(-32);
  });

  it("Whitespace checks", () => {
    const parsed1 = parseNumber(" 5");
    const parsed2 = parseNumber("5 ");
    const parsed3 = parseNumber(" 5 ");
    const parsed4 = parseNumber(" ");
    const parsed5 = parseNumber("");

    expect(parsed1).toBeNull();
    expect(parsed2).toBeNull();
    expect(parsed3).toBeNull();
    expect(parsed4).toBeNull();
    expect(parsed5).toBeNull();
  });
});

describe("Number Regex Validator", () => {
  it("Positive integers", () => {
    const validate1 = numberRegexValidator.test("32");
    const validate2 = numberRegexValidator.test("302");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
  });

  it("Positive floats", () => {
    const validate1 = numberRegexValidator.test("32,3");
    const validate2 = numberRegexValidator.test("302,634");
    const validate3 = numberRegexValidator.test("32.3");
    const validate4 = numberRegexValidator.test("302.634");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
    expect(validate3).toBeTruthy();
    expect(validate4).toBeTruthy();
  });

  it("Negative integers", () => {
    const validate1 = numberRegexValidator.test("-32");
    const validate2 = numberRegexValidator.test("-302");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
  });

  it("Negative floats", () => {
    const validate1 = numberRegexValidator.test("-32,3");
    const validate2 = numberRegexValidator.test("-302,634");
    const validate3 = numberRegexValidator.test("-32.3");
    const validate4 = numberRegexValidator.test("-302.634");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
    expect(validate3).toBeTruthy();
    expect(validate4).toBeTruthy();
  });

  it("Whitespace checks", () => {
    const validate1 = numberRegexValidator.test(" 5");
    const validate2 = numberRegexValidator.test("5 ");
    const validate3 = numberRegexValidator.test(" ");
    const validate4 = numberRegexValidator.test("");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });

  it("Zero checks", () => {
    const validate1 = numberRegexValidator.test("0");
    const validate2 = numberRegexValidator.test("-0");
    const validate3 = numberRegexValidator.test("0.00300002000");
    const validate4 = numberRegexValidator.test("-0.00300002000");
    const validate5 = numberRegexValidator.test("000");
    const validate6 = numberRegexValidator.test("030");
    const validate7 = numberRegexValidator.test("00.32");
    const validate8 = numberRegexValidator.test("-00.302");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
    expect(validate3).toBeTruthy();
    expect(validate4).toBeTruthy();
    expect(validate5).toBeFalsy();
    expect(validate6).toBeFalsy();
    expect(validate7).toBeFalsy();
    expect(validate8).toBeFalsy();
  });

  it("Edge cases", () => {
    const validate1 = numberRegexValidator.test("32.");
    const validate2 = numberRegexValidator.test("-32.");
    const validate3 = numberRegexValidator.test("-");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
    expect(validate3).toBeFalsy();
  });

  it("Special characters", () => {
    const validate1 = numberRegexValidator.test("+");
    const validate2 = numberRegexValidator.test("ph0.2");
    const validate3 = numberRegexValidator.test("0.2ph");
    const validate4 = numberRegexValidator.test("number");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });
});

describe("Positive Number Regex Validator", () => {
  it("Negative integers", () => {
    const validate1 = positiveNumberRegexValidator.test("-32");
    const validate2 = positiveNumberRegexValidator.test("-302");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
  });

  it("Negative floats", () => {
    const validate1 = positiveNumberRegexValidator.test("-32,3");
    const validate2 = positiveNumberRegexValidator.test("-302,634");
    const validate3 = positiveNumberRegexValidator.test("-32.3");
    const validate4 = positiveNumberRegexValidator.test("-302.634");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });
});

describe("Integer Regex Validator", () => {
  it("Positive integers", () => {
    const validate1 = integerRegexValidator.test("32");
    const validate2 = integerRegexValidator.test("302");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
  });

  it("Positive floats", () => {
    const validate1 = integerRegexValidator.test("32,3");
    const validate2 = integerRegexValidator.test("302,634");
    const validate3 = integerRegexValidator.test("32.");
    const validate4 = integerRegexValidator.test("302.634");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });

  it("Negative integers", () => {
    const validate1 = integerRegexValidator.test("-32");
    const validate2 = integerRegexValidator.test("-302");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
  });

  it("Negative floats", () => {
    const validate1 = integerRegexValidator.test("-32,3");
    const validate2 = integerRegexValidator.test("-302,634");
    const validate3 = integerRegexValidator.test("-32.3");
    const validate4 = integerRegexValidator.test("-302.634");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });

  it("Whitespace checks", () => {
    const validate1 = integerRegexValidator.test(" 5");
    const validate2 = integerRegexValidator.test("5 ");
    const validate3 = integerRegexValidator.test(" ");
    const validate4 = integerRegexValidator.test("");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });

  it("Zero checks", () => {
    const validate1 = integerRegexValidator.test("0");
    const validate2 = integerRegexValidator.test("-0");
    const validate3 = integerRegexValidator.test("000");
    const validate4 = integerRegexValidator.test("030");

    expect(validate1).toBeTruthy();
    expect(validate2).toBeTruthy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });

  it("Edge cases", () => {
    const validate1 = integerRegexValidator.test("-");
    const validate2 = integerRegexValidator.test("32.");
    const validate3 = integerRegexValidator.test("-32.");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
  });

  it("Special characters", () => {
    const validate1 = integerRegexValidator.test("+");
    const validate2 = integerRegexValidator.test("ph2");
    const validate3 = integerRegexValidator.test("2ph");
    const validate4 = integerRegexValidator.test("number");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });
});

describe("Positive Integer Regex Validator", () => {
  it("Negative integers", () => {
    const validate1 = positiveIntegerRegexValidator.test("-32");
    const validate2 = positiveIntegerRegexValidator.test("-302");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
  });

  it("Negative floats", () => {
    const validate1 = positiveIntegerRegexValidator.test("-32,3");
    const validate2 = positiveIntegerRegexValidator.test("-302,634");
    const validate3 = positiveIntegerRegexValidator.test("-32.3");
    const validate4 = positiveIntegerRegexValidator.test("-302.634");

    expect(validate1).toBeFalsy();
    expect(validate2).toBeFalsy();
    expect(validate3).toBeFalsy();
    expect(validate4).toBeFalsy();
  });
});
