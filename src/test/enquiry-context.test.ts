import { describe, expect, it } from "vitest";
import { enquiryDateLines, istToday } from "@/lib/enquiry-context";

describe("Journey dock enquiry context", () => {
  it("keeps an empty date selection out of the quote handoff", () => {
    expect(enquiryDateLines({ category: "selfdrive", travelDate: "", returnDate: "" })).toBe("");
  });

  it("carries travel and return dates as non-PII quote details", () => {
    expect(enquiryDateLines({ category: "bike", travelDate: "2026-12-15", returnDate: "2026-12-17" })).toBe("Travel date: 2026-12-15\nReturn date: 2026-12-17");
  });

  it("returns an ISO-style calendar date for the India time zone", () => {
    expect(istToday()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});