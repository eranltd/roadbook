import { describe, expect, it } from "vitest";
import { shopClosure } from "./closures";

describe("shopClosure", () => {
  it("names the holiday even when it falls on a Sunday", () => {
    expect(shopClosure("2027-08-15", "IT")).toEqual({ kind: "holiday", holiday: "ferragosto" });
  });

  it("flags a plain Sunday", () => {
    expect(shopClosure("2027-08-22", "IT")).toEqual({ kind: "sunday" });
  });

  it("flags Ferragosto on a weekday", () => {
    expect(shopClosure("2028-08-15", "IT")).toEqual({ kind: "holiday", holiday: "ferragosto" });
  });

  it("leaves an ordinary weekday open", () => {
    expect(shopClosure("2027-08-16", "IT")).toBeNull();
  });
});
