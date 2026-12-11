import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Category } from "@/data/ameena-fleet";

/**
 * Shared, in-memory, non-PII enquiry context (Phase 05 Batch B2 foundation).
 * Carries the journey type and optional dates a visitor chose in the home
 * journey dock through navigation to /fleet and into the existing
 * WhatsApp/quote handoff, without putting anything in the URL and without
 * collecting any personal data. This is the shape a later batch's unified
 * quotation flow (EnquiryProvider/B4) is expected to build on.
 */
export type EnquiryCategory = Exclude<Category, "all"> | "";

export type Enquiry = {
  category: EnquiryCategory;
  travelDate: string; // ISO yyyy-mm-dd, "" when not set
  returnDate: string; // ISO yyyy-mm-dd, "" when not set
};

const EMPTY_ENQUIRY: Enquiry = { category: "", travelDate: "", returnDate: "" };

type EnquiryContextValue = {
  enquiry: Enquiry;
  setEnquiry: (next: Enquiry) => void;
  clearEnquiry: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [enquiry, setEnquiryState] = useState<Enquiry>(EMPTY_ENQUIRY);
  const value = useMemo<EnquiryContextValue>(
    () => ({ enquiry, setEnquiry: setEnquiryState, clearEnquiry: () => setEnquiryState(EMPTY_ENQUIRY) }),
    [enquiry],
  );
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within an EnquiryProvider");
  return ctx;
}

/** Renders any dates on the enquiry as extra lines for a WhatsApp message. Empty when nothing is set. */
export function enquiryDateLines(enquiry: Enquiry): string {
  const lines: string[] = [];
  if (enquiry.travelDate) lines.push(`Travel date: ${enquiry.travelDate}`);
  if (enquiry.returnDate) lines.push(`Return date: ${enquiry.returnDate}`);
  return lines.join("\n");
}

/** Today's date in IST (Asia/Kolkata), as an ISO yyyy-mm-dd string, regardless of the visitor's own timezone. */
export function istToday(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
