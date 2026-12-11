import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Fuel,
  MapPin,
  MessageCircle,
  Settings2,
  UsersRound,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { categories, vehicles } from "@/data/ameena-fleet";
import {
  BRAND_ASSETS,
  resolveFleetAsset,
  SERVICE_ASSETS,
  type AssetBodyType,
} from "@/lib/ameena-assets";
import { MAP_LINK, whatsappLink } from "@/lib/ameena";
import { enquiryDateLines, useEnquiry } from "@/lib/enquiry-context";
import { JourneyDock } from "@/components/ameena/journey-dock";
import {
  AssetMedia,
  RoadbookHeroStage,
  RoadbookLocalGraphic,
  RoadbookVehicleIllustration,
} from "@/components/ameena/roadbook-graphics";

const byId = (id: string) => {
  const vehicle = vehicles.find((item) => item.id === id);
  if (!vehicle) throw new Error(`Missing curated vehicle: ${id}`);
  return vehicle;
};

const categoryLabel = new Map(categories.map((cat) => [cat.id, cat.name]));

const serviceTiles: {
  id: "selfdrive" | "wedding" | "airport" | "corporate" | "bus" | "bike";
  title: string;
  copy: string;
  bodyType: AssetBodyType;
}[] = [
  {
    id: "selfdrive",
    title: "Self-drive cars",
    copy: "Choose a car for your own plans.",
    bodyType: "hatchback",
  },
  {
    id: "wedding",
    title: "Wedding & events",
    copy: "Vehicles for your occasion.",
    bodyType: "sedan",
  },
  {
    id: "airport",
    title: "Airport transfers",
    copy: "Share your pickup or drop details.",
    bodyType: "suv",
  },
  {
    id: "corporate",
    title: "Corporate travel",
    copy: "Transport for business requirements.",
    bodyType: "sedan",
  },
  {
    id: "bus",
    title: "Buses & coaches",
    copy: "Plan transport for your group.",
    bodyType: "minibus",
  },
  {
    id: "bike",
    title: "Motorcycles",
    copy: "Explore two-wheel rental options.",
    bodyType: "motorcycle",
  },
];

const curatedFeatured = [
  "sd-swift",
  "wedding-jaguar-xf",
  "sd-ertiga",
  "bus-12",
  "airport-innova",
  "bike-bullet",
].map(byId);

const processSteps = [
  { label: "Choose", copy: "Find a vehicle or ask for guidance." },
  { label: "Share", copy: "Provide your dates and requirements." },
  { label: "Review", copy: "Discuss availability, quotation and rental terms." },
  { label: "Confirm", copy: "Proceed only once arrangements are agreed." },
];

const faqs = [
  {
    q: "How do I get a quotation?",
    a: "Choose a service or vehicle and share your rental requirements. Review your enquiry before contacting the team.",
  },
  {
    q: "Does choosing dates reserve a vehicle?",
    a: "No. Dates help the team understand your request. Availability and booking must be confirmed separately.",
  },
  {
    q: "What if I do not know which vehicle I need?",
    a: "Ask the team to help choose and tell them about your journey, passengers, and dates.",
  },
  {
    q: "Where can I ask about deposits and documents?",
    a: "Discuss applicable rental requirements with the team before accepting a quotation.",
  },
];

function formatTransmission(value: string) {
  return value === "Auto" ? "Automatic" : value;
}

export function HomeSections() {
  const { enquiry } = useEnquiry();
  const heroActionsRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const [processRevealed, setProcessRevealed] = useState(false);

  // Hides the mobile call/quote bar while the hero's own actions are on
  // screen, so the two never compete for attention.
  useEffect(() => {
    const node = heroActionsRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          document.body.classList.toggle("rb-hero-actions-visible", entry.isIntersecting);
        }
      },
      { rootMargin: "0px 0px -64px 0px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.body.classList.remove("rb-hero-actions-visible");
    };
  }, []);

  // One-time entrance trigger for the Roadbook process route rail.
  useEffect(() => {
    const node = processRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setProcessRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setProcessRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const withDates = (base: string) => {
    const dates = enquiryDateLines(enquiry);
    return `${base}${dates ? `\n${dates}` : ""}`;
  };

  return (
    <main id="main-content">
      <section className="rb-hero" aria-labelledby="hero-title">
        <div className="rb-container rb-hero-grid">
          <div className="rb-hero-copy">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              Vehicle rentals · Hyderabad
            </p>
            <h1 id="hero-title">Find the right vehicle for your journey.</h1>
            <p className="rb-hero-body">
              Self-drive cars, wedding vehicles, airport transfers, corporate travel, coaches and
              motorcycles. Choose your vehicle or tell us what you need.
            </p>
            <div className="rb-hero-actions" ref={heroActionsRef}>
              <Link className="button button-primary" to="/fleet" search={{}}>
                Explore vehicles <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                className="button button-outline"
                href={whatsappLink(
                  withDates("Hello Ameena Travels! 👋\n\nI'd like a quote for a vehicle."),
                )}
                target="_blank"
                rel="noreferrer"
              >
                Get a quote
              </a>
            </div>
          </div>
          <RoadbookHeroStage asset={BRAND_ASSETS.hero} />
        </div>
      </section>

      <JourneyDock />

      <section id="collections" className="rb-services" aria-labelledby="services-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                01 / Choose your journey
              </p>
              <h2 id="services-title">What are you planning?</h2>
            </div>
            <p className="rb-section-sub">Explore the service that suits your requirements.</p>
          </div>
          <div className="rb-service-mosaic">
            {serviceTiles.map((tile, index) => {
              const serviceAsset = SERVICE_ASSETS[tile.id];
              const isAnchor = tile.id === "selfdrive";
              return (
                <Link
                  key={tile.id}
                  to="/fleet"
                  search={{ category: tile.id }}
                  className={`rb-service-tile rb-service-tile-${tile.id}`}
                >
                  <span className="rb-service-top">
                    <span className="rb-service-index">
                      {String(index + 1).padStart(2, "0")}
                      {isAnchor ? " / SELF-DRIVE" : ""}
                    </span>
                    <span className="rb-service-visual">
                      <AssetMedia
                        asset={serviceAsset}
                        className="rb-service-img"
                        fallback={
                          <RoadbookVehicleIllustration
                            bodyType={tile.bodyType}
                            onDark={isAnchor}
                            compact={!isAnchor}
                          />
                        }
                      />
                    </span>
                  </span>
                  <span className="rb-service-body">
                    <span className="rb-service-text">
                      <span className="rb-service-title">{tile.title}</span>
                      <span className="rb-service-copy">{tile.copy}</span>
                    </span>
                    <span className="rb-service-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="rb-featured" aria-labelledby="featured-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                02 / The catalogue
              </p>
              <h2 id="featured-title">Explore the fleet.</h2>
            </div>
            <p className="rb-section-sub">
              Browse a selection of vehicle listings, then find the right option in the full
              catalogue.
            </p>
          </div>
          <div className="rb-featured-grid">
            {curatedFeatured.map((vehicle) => {
              const asset = resolveFleetAsset(vehicle.image, vehicle.type, vehicle.category);
              const serviceName = categoryLabel.get(vehicle.category) ?? vehicle.category;
              return (
                <article key={vehicle.id} className="rb-featured-card">
                  <div className="rb-featured-photo">
                    <span className="rb-photo-caption">
                      {asset.available ? vehicle.type : "Type illustration · photo pending"}
                    </span>
                    <AssetMedia
                      asset={asset}
                      className="rb-featured-img"
                      fallback={
                        <RoadbookVehicleIllustration bodyType={asset.bodyType ?? "sedan"} compact />
                      }
                    />
                  </div>
                  <div className="rb-featured-body">
                    <span className="rb-featured-type">
                      {serviceName} · {vehicle.type}
                    </span>
                    <h3>{vehicle.name}</h3>
                    <p className="rb-featured-specs">
                      <span>
                        <UsersRound size={14} aria-hidden="true" />
                        {vehicle.seats} seats
                      </span>
                      <span>
                        <Fuel size={14} aria-hidden="true" />
                        {vehicle.fuel}
                      </span>
                      <span>
                        <Settings2 size={14} aria-hidden="true" />
                        {formatTransmission(vehicle.transmission)}
                      </span>
                    </p>
                    <div className="rb-featured-actions">
                      <a
                        className="button button-primary rb-featured-quote"
                        href={whatsappLink(
                          withDates(
                            `Hello Ameena Travels! 👋\n\nI'd like a quote for the *${vehicle.name}*.`,
                          ),
                        )}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Request quote <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      <Link
                        className="rb-featured-details"
                        to="/fleet"
                        search={{ category: vehicle.category, vehicle: vehicle.id }}
                      >
                        Details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="rb-featured-note">
            Catalogue specifications are from existing records and remain subject to confirmation.
          </p>
          <div className="rb-featured-cta">
            <Link className="button button-outline" to="/fleet" search={{}}>
              View all {vehicles.length} listings <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="about" className="rb-local" aria-labelledby="local-title">
        <div className="rb-container rb-local-grid">
          <RoadbookLocalGraphic asset={BRAND_ASSETS.localProof} />
          <div className="rb-local-copy">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              03 / The local connection
            </p>
            <h2 id="local-title">Start with a conversation.</h2>
            <p>
              Based in New Malakpet, Ameena Travels brings together vehicle options for different
              travel requirements. Share your plans with the team to discuss a suitable rental.
            </p>
            <div className="rb-local-actions">
              <a
                className="button button-primary"
                href={whatsappLink(
                  withDates("Hello Ameena Travels! 👋\n\nI'd like to discuss a rental."),
                )}
                target="_blank"
                rel="noreferrer"
              >
                Discuss your rental <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="rb-text-link" href={MAP_LINK} target="_blank" rel="noreferrer">
                <MapPin size={15} aria-hidden="true" />
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        ref={processRef}
        className={`rb-process ${processRevealed ? "rb-process-visible" : ""}`}
        aria-labelledby="process-title"
      >
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow rb-eyebrow-dark">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                04 / How it works
              </p>
              <h2 id="process-title">From choice to confirmation.</h2>
            </div>
            <p className="rb-section-sub">Know what happens next before you commit.</p>
          </div>
          <ol className="rb-process-rail">
            {processSteps.map((step, index) => (
              <li
                key={step.label}
                className="rb-process-step"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="rb-process-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rb-faq" aria-labelledby="faq-title">
        <div className="rb-container rb-faq-grid">
          <div className="rb-faq-head">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              05 / Rental guidance
            </p>
            <h2 id="faq-title">Before you enquire.</h2>
            <p>Helpful answers before you contact the team.</p>
          </div>
          <div className="rb-faq-list">
            {faqs.map((faq) => (
              <details key={faq.q} className="rb-faq-item">
                <summary>
                  <span>{faq.q}</span>
                  <span className="rb-faq-marker" aria-hidden="true" />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="rb-closing" aria-labelledby="closing-title">
        <div className="rb-container rb-closing-inner">
          <div>
            <h2 id="closing-title">Have a journey in mind?</h2>
            <p>Share your requirements for a personalised quotation.</p>
          </div>
          <a
            className="button button-primary"
            href={whatsappLink(
              withDates("Hello Ameena Travels! 👋\n\nI'd like to request a quote."),
            )}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Request a quote
          </a>
        </div>
      </section>
    </main>
  );
}
