import { describe, expect, it } from "vitest";
import { startFromStored } from "./tripStart";

describe("startFromStored", () => {
  it("keeps a real date and ignores anything else", () => {
    expect(startFromStored("2027-08-16", "2027-08-14")).toBe("2027-08-16");
    expect(startFromStored(null, "2027-08-14")).toBe("2027-08-14");
    expect(startFromStored("soon", "2027-08-14")).toBe("2027-08-14");
  });
});
