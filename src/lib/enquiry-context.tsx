import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { categories, type Category, type Vehicle } from "@/data/ameena-fleet";
import { whatsappLink } from "@/lib/ameena";

/**
 * Shared, in-memory, non-PII enquiry context (Stage A2 foundation for A3).
 * Carries the journey type, optional selected vehicle ID/name, optional dates,
 * and enquiry intent across routes without putting personal data in URLs or storage.
 */
export type EnquiryCategory = Exclude<Category, "all"> | "";
export type EnquiryIntent = "vehicle" | "service" | "help";

export type Enquiry = {
  category: EnquiryCategory;
  vehicleId?: string;
  vehicleName?: string;
  travelDate: string; // ISO yyyy-mm-dd, "" when not set
  returnDate: string; // ISO yyyy-mm-dd, "" when not set
  intent?: EnquiryIntent;
};

const EMPTY_ENQUIRY: Enquiry = { category: "", travelDate: "", returnDate: "" };
const RANGE_CATEGORIES: ReadonlyArray<EnquiryCategory> = ["", "selfdrive", "bike"];

type EnquiryContextValue = {
  enquiry: Enquiry;
  setEnquiry: (next: Enquiry) => void;
  selectServiceContext: (category: EnquiryCategory) => void;
  selectVehicleContext: (vehicle: Vehicle) => void;
  clearDates: () => void;
  clearEnquiry: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [enquiry, setEnquiryState] = useState<Enquiry>(EMPTY_ENQUIRY);

  const selectServiceContext = useCallback((category: EnquiryCategory) => {
    setEnquiryState((prev) => {
      const clearVehicle = Boolean(category && prev.category && prev.category !== category);
      return {
        category,
        travelDate: prev.travelDate,
        returnDate: RANGE_CATEGORIES.includes(category) ? prev.returnDate : "",
        intent: "service",
        ...(!clearVehicle && prev.vehicleId !== undefined ? { vehicleId: prev.vehicleId } : {}),
        ...(!clearVehicle && prev.vehicleName !== undefined
          ? { vehicleName: prev.vehicleName }
          : {}),
      };
    });
  }, []);

  const selectVehicleContext = useCallback((vehicle: Vehicle) => {
    setEnquiryState((prev) => ({
      ...prev,
      category: vehicle.category,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      returnDate: RANGE_CATEGORIES.includes(vehicle.category) ? prev.returnDate : "",
      intent: "vehicle",
    }));
  }, []);

  const clearDates = useCallback(() => {
    setEnquiryState((prev) => ({ ...prev, travelDate: "", returnDate: "" }));
  }, []);

  const clearEnquiry = useCallback(() => {
    setEnquiryState(EMPTY_ENQUIRY);
  }, []);

  const value = useMemo<EnquiryContextValue>(
    () => ({
      enquiry,
      setEnquiry: setEnquiryState,
      selectServiceContext,
      selectVehicleContext,
      clearDates,
      clearEnquiry,
    }),
    [enquiry, selectServiceContext, selectVehicleContext, clearDates, clearEnquiry],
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
  if (enquiry.returnDate && RANGE_CATEGORIES.includes(enquiry.category)) {
    lines.push(`Return date: ${enquiry.returnDate}`);
  }
  return lines.join("\n");
}

/** Builds a structured WhatsApp quotation URL preserving service, vehicle, dates, and optional notes without PII. */
export function buildEnquiryWhatsappUrl(options: {
  enquiry: Enquiry;
  category?: EnquiryCategory;
  vehicle?: Vehicle;
  intent?: EnquiryIntent;
  extraNotes?: string[];
}): string {
  const effectiveCategory =
    options.vehicle?.category ?? options.category ?? options.enquiry.category;
  const serviceLabel = categories.find((c) => c.id === effectiveCategory)?.name;
  const effectiveVehicleName =
    options.vehicle?.name ??
    (options.intent === "help"
      ? "Help me choose"
      : options.enquiry.vehicleId && options.enquiry.category === effectiveCategory
        ? options.enquiry.vehicleName
        : undefined);

  const lines = ["Hello Ameena Travels, I would like a rental quotation."];
  if (serviceLabel && effectiveCategory) {
    lines.push(`Service: ${serviceLabel}`);
  }
  if (effectiveVehicleName) {
    lines.push(`Vehicle: ${effectiveVehicleName}`);
  } else if (options.intent === "help") {
    lines.push("Vehicle: Help me choose");
  }

  const dates = enquiryDateLines({
    ...options.enquiry,
    category: effectiveCategory,
  });
  if (dates) lines.push(dates);

  if (options.extraNotes) {
    for (const note of options.extraNotes) {
      if (note.trim()) lines.push(note.trim());
    }
  }

  lines.push("Please confirm availability, quotation and applicable rental requirements.");
  return whatsappLink(lines.join("\n"));
}

/** Today's date in IST (Asia/Kolkata), as an ISO yyyy-mm-dd string, regardless of the visitor's own timezone. */
export function istToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
