import { describe, expect, it } from "vitest";
import { AREAS } from "../../data/research/stays";
import { areaStays, nightOfDay, pickOf } from "./lodging";

describe("lodging", () => {
  it("lays the Dolomites cabin and the Kronplatz hotel end to end from 14 August", () => {
    const dates = Object.fromEntries(areaStays(AREAS, "2027-08-14").map((s) => [s.area.id, [s.checkIn, s.checkOut]]));
    expect(dates).toEqual({
      verona: ["2027-08-14", "2027-08-15"],
      garda: ["2027-08-15", "2027-08-17"],
      dolomites: ["2027-08-17", "2027-08-25"],
      kronplatz: ["2027-08-25", "2027-08-28"],
    });
  });

  it("numbers the nights within the area and within the 11-night Dolomites leg", () => {
    const at = (day: number) => {
      const night = nightOfDay(AREAS, day);
      return night && [night.area.id, night.inArea, night.inLeg];
    };
    expect(at(0)).toEqual(["verona", 1, null]);
    expect(at(1)).toEqual(["garda", 1, null]);
    expect(at(3)).toEqual(["dolomites", 1, 1]);
    expect(at(10)).toEqual(["dolomites", 8, 8]);
    expect(at(11)).toEqual(["kronplatz", 1, 9]);
    expect(at(13)).toEqual(["kronplatz", 3, 11]);
    expect(at(14)).toBeNull();
  });

  it("picks Transmontana for the cabin and Falkensteiner Kronplatz for the hotel", () => {
    expect(pickOf(AREAS.find((a) => a.id === "dolomites")!)?.id).toBe("transmontana");
    expect(pickOf(AREAS.find((a) => a.id === "kronplatz")!)?.id).toBe("falkensteiner-kronplatz");
  });
});
