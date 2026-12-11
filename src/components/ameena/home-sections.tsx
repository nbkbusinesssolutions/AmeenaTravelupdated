import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Fuel, MessageCircle, Settings2, UsersRound } from "lucide-react";
import { useEffect, useRef } from "react";
import { vehicles } from "@/data/ameena-fleet";
import { whatsappLink } from "@/lib/ameena";
import { enquiryDateLines, useEnquiry } from "@/lib/enquiry-context";
import { JourneyDock } from "@/components/ameena/journey-dock";

// Phase 05 Batch B2 — Roadbook homepage. Every image below is an existing,
// already-catalogued Ameena Travels fleet photo (src/data/ameena-fleet.ts);
// none are generated or stock substitutes. See the Batch B2 report for the
// asset-by-asset mapping and the open authenticity/licensing question that
// applies to all studio vehicle photography on this site (an owner-level
// item, not something this batch can verify or invent an answer to).

const byId = (id: string) => {
  const vehicle = vehicles.find((item) => item.id === id);
  if (!vehicle) throw new Error(`Missing curated vehicle: ${id}`);
  return vehicle;
};

const heroVehicle = byId("wedding-jaguar-xjl");

const serviceTiles = [
  { id: "selfdrive" as const, title: "Self-drive cars", copy: "Choose a car for your own plans.", image: byId("sd-fronx").image },
  { id: "wedding" as const, title: "Wedding & events", copy: "Vehicles for your occasion.", image: byId("wedding-bmw").image },
  { id: "airport" as const, title: "Airport transfers", copy: "Share your pickup or drop details.", image: byId("airport-sedan").image },
  { id: "corporate" as const, title: "Corporate travel", copy: "Transport for business requirements.", image: byId("corp-suv").image },
  { id: "bus" as const, title: "Buses & coaches", copy: "Plan transport for your group.", image: byId("bus-12").image },
  { id: "bike" as const, title: "Motorcycles", copy: "Explore two-wheel rental options.", image: byId("bike-harley").image },
];

const curatedFeatured = ["sd-swift", "wedding-jaguar-xf", "sd-ertiga", "bus-12", "airport-innova", "bike-bullet"].map(byId);

const processSteps = [
  { label: "Choose", copy: "Find a vehicle or ask for guidance." },
  { label: "Share", copy: "Provide your dates and requirements." },
  { label: "Review", copy: "Discuss availability, quotation and rental terms." },
  { label: "Confirm", copy: "Proceed only once arrangements are agreed." },
];

const faqs = [
  { q: "How do I get a quotation?", a: "Choose a service or vehicle and share your rental requirements. Review your enquiry before contacting the team." },
  { q: "Does choosing dates reserve a vehicle?", a: "No. Dates help the team understand your request. Availability and booking must be confirmed separately." },
  { q: "What if I do not know which vehicle I need?", a: "Ask the team to help choose and tell them about your journey." },
  { q: "Where can I ask about deposits and documents?", a: "Discuss applicable rental requirements with the team before accepting a quotation." },
];

export function HomeSections() {
  const { enquiry } = useEnquiry();
  const heroActionsRef = useRef<HTMLDivElement>(null);

  // Hides the mobile call/quote bar while the hero's own actions are on
  // screen, so the two never compete for attention.
  useEffect(() => {
    const node = heroActionsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) document.body.classList.toggle("rb-hero-actions-visible", entry.isIntersecting);
    }, { rootMargin: "0px 0px -64px 0px" });
    observer.observe(node);
    return () => { observer.disconnect(); document.body.classList.remove("rb-hero-actions-visible"); };
  }, []);

  const withDates = (base: string) => { const dates = enquiryDateLines(enquiry); return `${base}${dates ? `\n${dates}` : ""}`; };

  return <main id="main-content">
    <section className="rb-hero" aria-labelledby="hero-title">
      <div className="rb-container rb-hero-grid">
        <div className="rb-hero-copy">
          <p className="rb-eyebrow"><span className="rb-eyebrow-mark" aria-hidden="true" />Vehicle rentals · Hyderabad</p>
          <h1 id="hero-title">Find the right vehicle for your journey.</h1>
          <p className="rb-hero-body">Self-drive cars, wedding vehicles, airport transfers, corporate travel, coaches and motorcycles. Choose your vehicle or tell us what you need.</p>
          <div className="rb-hero-actions" ref={heroActionsRef}>
            <Link className="button button-primary" to="/fleet" search={{}}>Explore vehicles <ArrowRight size={16} /></Link>
            <a className="button button-outline" href={whatsappLink(withDates("Hello Ameena Travels! 👋\n\nI'd like a quote for a vehicle."))} target="_blank" rel="noreferrer">Get a quote</a>
          </div>
        </div>
        <div className="rb-hero-photo">
          <img src={heroVehicle.image} alt={`${heroVehicle.name} — ${heroVehicle.type}`} />
          <span className="rb-hero-photo-tag">Representative image <em>/01</em></span>
        </div>
      </div>
    </section>

    <JourneyDock />

    <section id="collections" className="rb-services" aria-labelledby="services-title">
      <div className="rb-container">
        <div className="rb-services-head"><h2 id="services-title">What are you planning?</h2><p>Explore the service that suits your requirements.</p></div>
        <div className="rb-service-mosaic">
          {serviceTiles.map((tile, index) => <Link key={tile.id} to="/fleet" search={{ category: tile.id }} className={`rb-service-tile rb-service-tile-${tile.id}`}>
            <span className="rb-service-photo"><img src={tile.image} alt="" /></span>
            <span className="rb-service-body">
              <span className="rb-service-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="rb-service-title">{tile.title}</span>
              <span className="rb-service-copy">{tile.copy}</span>
              <span className="rb-service-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
            </span>
          </Link>)}
        </div>
      </div>
    </section>

    <section className="rb-featured" aria-labelledby="featured-title">
      <div className="rb-container">
        <div className="rb-featured-head"><h2 id="featured-title">Explore the fleet.</h2><p>Browse a selection of vehicle listings, then find the right option in the full catalogue.</p></div>
        <div className="rb-featured-grid">
          {curatedFeatured.map((vehicle) => <article key={vehicle.id} className="rb-featured-card">
            <div className="rb-featured-photo"><img src={vehicle.image} alt={vehicle.name} /></div>
            <div className="rb-featured-body">
              <span className="rb-featured-type">{vehicle.type}</span>
              <h3>{vehicle.name}</h3>
              <p className="rb-featured-specs"><Fuel size={14} />{vehicle.fuel}<UsersRound size={14} />{vehicle.seats} seats<Settings2 size={14} />{vehicle.transmission}</p>
              <div className="rb-featured-actions">
                <a href={whatsappLink(withDates(`Hello Ameena Travels! 👋\n\nI'd like a quote for the *${vehicle.name}*.`))} target="_blank" rel="noreferrer">Request quote</a>
                <Link to="/fleet" search={{ category: vehicle.category, vehicle: vehicle.id }}>Details <ArrowUpRight size={14} /></Link>
              </div>
            </div>
          </article>)}
        </div>
        <div className="rb-featured-cta"><Link className="button button-outline" to="/fleet" search={{}}>View all {vehicles.length} listings</Link></div>
      </div>
    </section>

    <section id="about" className="rb-local" aria-labelledby="local-title">
      <div className="rb-container rb-local-grid">
        <div className="rb-local-graphic">
          <svg className="rb-local-route" viewBox="0 0 220 120" aria-hidden="true" focusable="false">
            <path d="M8 96 C 48 96, 48 40, 88 40 S 148 96, 188 96" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
            <circle cx="8" cy="96" r="5" fill="currentColor" />
            <circle cx="88" cy="40" r="3.5" fill="currentColor" />
            <circle cx="188" cy="96" r="5" fill="currentColor" />
          </svg>
          <p className="rb-local-title">New Malakpet.</p>
          <p className="rb-local-sub">Ameena Travels · Hyderabad</p>
        </div>
        <div className="rb-local-copy">
          <h2 id="local-title">Start with a conversation.</h2>
          <p>Based in New Malakpet, Ameena Travels brings together vehicle options for different travel requirements. Share your plans with the team to discuss a suitable rental.</p>
          <a className="button button-primary" href={whatsappLink(withDates("Hello Ameena Travels! 👋\n\nI'd like to discuss a rental."))} target="_blank" rel="noreferrer">Discuss your rental</a>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="rb-process" aria-labelledby="process-title">
      <div className="rb-container">
        <div className="rb-process-head"><h2 id="process-title">From choice to confirmation.</h2><p>Know what happens next before you commit.</p></div>
        <ol className="rb-process-rail">
          {processSteps.map((step, index) => <li key={step.label}><span className="rb-process-num">{String(index + 1).padStart(2, "0")}</span><h3>{step.label}</h3><p>{step.copy}</p></li>)}
        </ol>
      </div>
    </section>

    <section className="rb-faq" aria-labelledby="faq-title">
      <div className="rb-container rb-faq-grid">
        <div className="rb-faq-head"><h2 id="faq-title">Before you enquire.</h2><p>Helpful answers before you contact the team.</p></div>
        <div className="rb-faq-list">
          {faqs.map((faq) => <details key={faq.q} className="rb-faq-item"><summary>{faq.q}<ChevronDown className="rb-faq-chevron" size={18} aria-hidden="true" /></summary><p>{faq.a}</p></details>)}
        </div>
      </div>
    </section>

    <section id="contact" className="rb-closing" aria-labelledby="closing-title">
      <div className="rb-container rb-closing-inner">
        <h2 id="closing-title">Have a journey in mind?</h2>
        <p>Share your requirements for a personalised quotation.</p>
        <a className="button button-primary" href={whatsappLink(withDates("Hello Ameena Travels! 👋\n\nI'd like to request a quote."))} target="_blank" rel="noreferrer"><MessageCircle size={18} />Request a quote</a>
      </div>
    </section>
  </main>;
}
