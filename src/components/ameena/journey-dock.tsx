import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Calendar, CalendarCheck, Car } from "lucide-react";
import { useState, type FormEvent } from "react";
import { categories, type Category } from "@/data/ameena-fleet";
import { istToday, useEnquiry } from "@/lib/enquiry-context";

const journeyTypes = categories.filter((item): item is typeof item & { id: Exclude<Category, "all"> } => item.id !== "all");
const RETURN_ELIGIBLE: ReadonlyArray<string> = ["", "selfdrive", "bike"];

/**
 * Journey dock (Phase 05 Batch B2): the home page's structured enquiry
 * entry. Collects a journey type and optional dates, then hands off to the
 * existing /fleet category browsing — dates travel with the visitor via the
 * shared EnquiryProvider context, never the URL.
 */
export function JourneyDock() {
  const navigate = useNavigate({ from: "/" });
  const { setEnquiry } = useEnquiry();
  const [category, setCategory] = useState<Exclude<Category, "all"> | "">("");
  const [travelDate, setTravelDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [error, setError] = useState("");

  const showReturn = RETURN_ELIGIBLE.includes(category);
  const minTravel = istToday();
  const minReturn = travelDate || minTravel;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (showReturn && travelDate && returnDate && returnDate < travelDate) {
      setError("Return date can’t be before the travel date.");
      return;
    }
    setError("");
    setEnquiry({ category, travelDate, returnDate: showReturn ? returnDate : "" });
    navigate({ to: "/fleet", search: category ? { category } : {} });
  };

  return <section className="rb-dock-wrap" aria-label="Find a vehicle">
    <div className="rb-container">
      <form className={`rb-dock ${showReturn ? "rb-dock-has-return" : ""}`} onSubmit={handleSubmit}>
        <label className="rb-dock-field">
          <span className="rb-dock-label"><Car size={15} />Journey type</span>
          <select value={category} onChange={(event) => { setCategory(event.target.value as Exclude<Category, "all"> | ""); setError(""); }}>
            <option value="">Not sure yet</option>
            {journeyTypes.map((type) => <option key={type.id} value={type.id}>{type.name}</option>)}
          </select>
        </label>
        <label className="rb-dock-field">
          <span className="rb-dock-label"><Calendar size={15} />Travel date <em>(optional)</em></span>
          <input type="date" value={travelDate} min={minTravel} onChange={(event) => { setTravelDate(event.target.value); setError(""); }} />
        </label>
        {showReturn && <label className="rb-dock-field">
          <span className="rb-dock-label"><CalendarCheck size={15} />Return date <em>(optional)</em></span>
          <input type="date" value={returnDate} min={minReturn} onChange={(event) => { setReturnDate(event.target.value); setError(""); }} />
        </label>}
        <button className="rb-dock-submit" type="submit">Find a vehicle <ArrowRight size={16} /></button>
      </form>
      {error && <p className="rb-dock-error" role="alert">{error}</p>}
      <p className="rb-dock-helper">Dates help prepare your enquiry; they do not check or reserve availability.</p>
    </div>
  </section>;
}
