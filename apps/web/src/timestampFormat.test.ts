import { describe, expect, it } from "vite-plus/test";

import {
  formatDateTimeTimestamp,
  formatDayAwareTimestamp,
  formatFullTimestamp,
  formatShortTimestamp,
  formatUpcomingTimestamp,
} from "./timestampFormat";

describe("timestamps in an explicit time zone", () => {
  // 23:00 UTC on July 1 is 7 PM on July 1 in New York, whatever the host zone.
  const now = Date.parse("2026-07-01T23:00:00.000Z");
  const zone = "America/New_York";

  it("picks relative days from the calendar in that zone", () => {
    expect(formatUpcomingTimestamp("2026-07-02T00:30:00.000Z", "12-hour", now, zone)).not.toMatch(
      /tomorrow/,
    );
    expect(formatUpcomingTimestamp("2026-07-02T05:30:00.000Z", "12-hour", now, zone)).toMatch(
      /^tomorrow at /,
    );
    expect(formatDayAwareTimestamp("2026-07-01T03:30:00.000Z", "12-hour", now, zone)).toMatch(
      /^yesterday at /,
    );
  });
});

describe("Western digits", () => {
  const ARABIC_INDIC_DIGITS = /[٠-٩۰-۹]/;

  it("keeps Latin digits even under Arabic regional locales", () => {
    const sample = "2026-12-07T14:35:00.000Z";
    const outputs = [
      formatShortTimestamp(sample, "12-hour", "ar-SA"),
      formatDateTimeTimestamp(sample, "locale"),
      formatFullTimestamp(sample, "locale"),
      formatDayAwareTimestamp(
        "2026-06-25T14:35:00.000Z",
        "12-hour",
        Date.parse("2026-07-01T23:00:00.000Z"),
        "UTC",
      ),
    ];
    for (const output of outputs) {
      expect(output).toMatch(/[0-9]/);
      expect(output).not.toMatch(ARABIC_INDIC_DIGITS);
    }
  });
});
