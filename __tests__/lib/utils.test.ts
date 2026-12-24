import { freezeDate } from "../freeze-date";
import {
  addDays,
  formatDate,
  formatRuntime,
  getToday,
  getYear,
  isUpcoming,
} from "@/lib/utils";

afterEach(() => {
  jest.useRealTimers();
});

describe("isUpcoming", () => {
  const today = "2026-12-24";

  it("treats a movie released today as released", () => {
    expect(isUpcoming({ release_date: "2026-12-24" }, today)).toBe(false);
  });

  it("treats a movie released tomorrow as upcoming", () => {
    expect(isUpcoming({ release_date: "2026-12-25" }, today)).toBe(true);
  });

  it("treats an old movie as released", () => {
    expect(isUpcoming({ release_date: "1990-11-16" }, today)).toBe(false);
  });

  it("uses the status when there is no release date", () => {
    expect(isUpcoming({ release_date: "", status: "Planned" }, today)).toBe(
      true,
    );
    expect(isUpcoming({ release_date: null, status: "Released" }, today)).toBe(
      false,
    );
  });

  it("compares with the current date by default", () => {
    freezeDate(new Date("2027-01-13T00:00:00Z"));
    expect(isUpcoming({ release_date: "2027-01-13" })).toBe(false);
    expect(isUpcoming({ release_date: "2027-01-14" })).toBe(true);
  });
});

describe("dates", () => {
  it("returns today in UTC", () => {
    freezeDate(new Date("2026-12-24T23:30:00-05:00"));
    expect(getToday()).toBe("2026-12-25");
  });

  it("adds days across month, year and leap-year boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
  });

  it("formats a date without shifting it in western time zones", () => {
    // jest.config.mjs sets a time zone behind UTC.
    expect(new Date("2026-12-15").getDate()).toBe(14);
    expect(formatDate("2026-12-15")).toBe("Dec 15, 2026");
  });

  it("handles missing and invalid dates", () => {
    expect(formatDate("")).toBe("Unknown release date");
    expect(formatDate("not a date")).toBe("Unknown release date");
    expect(getYear(null)).toBe("Unknown");
  });
});

describe("formatRuntime", () => {
  it.each([
    [152, "2h 32m"],
    [120, "2h"],
    [45, "45m"],
    [0, "N/A"],
    [null, "N/A"],
  ])("formats %s as %s", (minutes, expected) => {
    expect(formatRuntime(minutes)).toBe(expected);
  });
});
