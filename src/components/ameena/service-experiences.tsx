import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";
import { vehicles } from "@/data/ameena-fleet";
import { PHONE_TEL } from "@/lib/ameena";
import { SERVICE_ASSETS } from "@/lib/ameena-assets";
import {
  getServiceByCategory,
  getServiceBySlug,
  SERVICES,
  type ServiceCategory,
  type ServiceDefinition,
} from "@/lib/ameena-services";
import { buildEnquiryWhatsappUrl, useEnquiry } from "@/lib/enquiry-context";
import { AssetMedia, RoadbookVehicleIllustration } from "@/components/ameena/roadbook-graphics";
import { VehicleCard } from "@/components/ameena/vehicle-card";

function ServiceSharedGuidance({
  service,
  extraNotes,
}: {
  service: ServiceDefinition;
  extraNotes?: string[];
}) {
  const { enquiry, selectServiceContext } = useEnquiry();
  const related = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceDefinition => Boolean(item));

  const quoteHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: service.category,
    intent: "help",
    ...(extraNotes ? { extraNotes } : {}),
  });

  return (
    <>
      <section className="rb-svc-guidance" aria-labelledby="svc-guidance-title">
        <div className="rb-container rb-svc-guidance-grid">
          <div className="rb-svc-guidance-head">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              Before you enquire
            </p>
            <h2 id="svc-guidance-title">{service.decisionTitle}.</h2>
            <p>{service.enquiryIntro}</p>
          </div>
          <ol className="rb-svc-points">
            {service.decisionPoints.map((point, idx) => (
              <li key={point.label}>
                <span className="rb-svc-point-num">{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{point.label}</h3>
                  <p>{point.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rb-faq" aria-labelledby="svc-faq-title">
        <div className="rb-container rb-faq-grid">
          <div className="rb-faq-head">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              Common questions
            </p>
            <h2 id="svc-faq-title">{service.name} guidance.</h2>
            <p>Clear answers before contacting the team.</p>
          </div>
          <div className="rb-faq-list">
            {service.faqs.map((faq) => (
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

      <section className="rb-svc-related" aria-labelledby="svc-related-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Other services
              </p>
              <h2 id="svc-related-title">Explore related journeys.</h2>
            </div>
            <Link to="/services" className="rb-text-link">
              All six services <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="rb-svc-related-grid">
            {related.map((item) => (
              <Link key={item.slug} to={item.path} className="rb-svc-related-card">
                <span className="rb-service-index">{item.ordinal}</span>
                <h3>{item.shortTitle}</h3>
                <p>{item.summary}</p>
                <span className="rb-svc-related-go">
                  Explore service <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="rb-closing" aria-labelledby="svc-closing-title">
        <div className="rb-container rb-closing-inner">
          <div>
            <h2 id="svc-closing-title">Ready to discuss {service.shortTitle.toLowerCase()}?</h2>
            <p>Availability and rental arrangements are confirmed separately by the team.</p>
          </div>
          <div className="rb-closing-actions">
            <a
              className="button button-primary"
              href={quoteHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => selectServiceContext(service.category)}
            >
              <MessageCircle size={18} aria-hidden="true" />
              Request a quote
            </a>
            <Link
              className="button button-outline"
              to="/fleet"
              search={{ category: service.category }}
            >
              Browse in catalogue
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServiceIndexPage() {
  const { enquiry } = useEnquiry();
  const helpHref = buildEnquiryWhatsappUrl({ enquiry, intent: "help" });

  return (
    <main id="main-content" className="rb-service-page">
      <section className="rb-pagehead" aria-labelledby="services-index-title">
        <div className="rb-container">
          <p className="rb-eyebrow">
            <span className="rb-eyebrow-mark" aria-hidden="true" />
            Six rental services · Hyderabad
          </p>
          <h1 id="services-index-title">Rental services in Hyderabad.</h1>
          <p className="rb-pagehead-lead">
            Explore our six dedicated service categories or ask the team to help match a vehicle to
            your travel plans.
          </p>
        </div>
      </section>

      <section className="rb-services-directory" aria-label="Service directory">
        <div className="rb-container rb-services-dir-grid">
          {SERVICES.map((service) => {
            const count = vehicles.filter((v) => v.category === service.category).length;
            const asset = SERVICE_ASSETS[service.category];
            return (
              <article key={service.slug} className="rb-svc-dir-card">
                <div className="rb-svc-dir-visual">
                  <span className="rb-photo-caption">
                    {asset.available ? service.shortTitle : "Type illustration · photo pending"}
                  </span>
                  <AssetMedia
                    asset={asset}
                    className="rb-vehicle-img"
                    fallback={<RoadbookVehicleIllustration bodyType={service.bodyType} compact />}
                  />
                </div>
                <div className="rb-svc-dir-body">
                  <span className="rb-service-index">
                    {service.ordinal} · {count} catalogue listings
                  </span>
                  <h2>{service.name}</h2>
                  <p>{service.summary}</p>
                  <div className="rb-svc-dir-actions">
                    <Link to={service.path} className="button button-primary">
                      Explore {service.name} <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                      to="/fleet"
                      search={{ category: service.category }}
                      className="rb-text-link"
                    >
                      View fleet ({count})
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="rb-closing" aria-labelledby="svc-index-help-title">
        <div className="rb-container rb-closing-inner">
          <div>
            <h2 id="svc-index-help-title">Not sure which service fits?</h2>
            <p>Share your dates and trip requirement and our team will suggest suitable options.</p>
          </div>
          <div className="rb-closing-actions">
            <a className="button button-primary" href={helpHref} target="_blank" rel="noreferrer">
              <MessageCircle size={18} aria-hidden="true" />
              Help me choose
            </a>
            <a className="button button-outline" href={PHONE_TEL}>
              <Phone size={16} aria-hidden="true" />
              Call the team
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

/** 01 / Self-Drive: Utility-first with quick body-size filter across all 10 self-drive cars. */
export function SelfDriveServicePage() {
  const service = getServiceByCategory("selfdrive");
  const list = vehicles.filter((v) => v.category === "selfdrive");
  const { enquiry, selectServiceContext } = useEnquiry();
  const [group, setGroup] = useState<"all" | "compact" | "family">("all");

  const visible = list.filter((v) => {
    if (group === "compact") return v.seats <= 5;
    if (group === "family") return v.seats >= 6;
    return true;
  });

  const helpHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: "selfdrive",
    intent: "help",
  });

  return (
    <main id="main-content" className="rb-service-page rb-svc-selfdrive">
      <section className="rb-svc-hero">
        <div className="rb-container rb-svc-hero-grid">
          <div>
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1>{service.h1}</h1>
            <p className="rb-pagehead-lead">{service.lead}</p>
            <div className="rb-svc-hero-actions">
              <a
                className="button button-primary"
                href={helpHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => selectServiceContext("selfdrive")}
              >
                Request self-drive quote <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                className="button button-outline"
                to="/fleet"
                search={{ category: "selfdrive" }}
              >
                Filter in full catalogue ({list.length})
              </Link>
            </div>
          </div>
          <div className="rb-svc-hero-well">
            <span className="rb-photo-caption">
              {SERVICE_ASSETS.selfdrive.available
                ? service.name
                : "Type illustration · self-drive photo pending"}
            </span>
            <AssetMedia
              asset={SERVICE_ASSETS.selfdrive}
              priority
              className="rb-detail-img"
              fallback={<RoadbookVehicleIllustration bodyType="hatchback" />}
            />
          </div>
        </div>
      </section>

      <section className="rb-svc-collection" aria-labelledby="sd-fleet-title">
        <div className="rb-container">
          <div className="rb-svc-toolbar">
            <div>
              <h2 id="sd-fleet-title">Self-drive vehicles ({visible.length}).</h2>
              <p>Switch between city hatchbacks and 6–7 seat family MPVs/SUVs.</p>
            </div>
            <div className="rb-segment-group" role="group" aria-label="Filter self-drive size">
              <button
                type="button"
                className={`rb-cat-chip ${group === "all" ? "rb-cat-chip-active" : ""}`}
                aria-pressed={group === "all"}
                onClick={() => setGroup("all")}
              >
                All ({list.length})
              </button>
              <button
                type="button"
                className={`rb-cat-chip ${group === "compact" ? "rb-cat-chip-active" : ""}`}
                aria-pressed={group === "compact"}
                onClick={() => setGroup("compact")}
              >
                5-seat hatchbacks & crossovers
              </button>
              <button
                type="button"
                className={`rb-cat-chip ${group === "family" ? "rb-cat-chip-active" : ""}`}
                aria-pressed={group === "family"}
                onClick={() => setGroup("family")}
              >
                6–7 seat MPVs & SUVs
              </button>
            </div>
          </div>
          <div className="rb-catalogue-grid">
            {visible.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                fleetSearch={{ category: "selfdrive" }}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceSharedGuidance service={service} />
    </main>
  );
}

/** 02 / Wedding & Events: Expressive editorial showcase splitting Flagship Sedans and Bridal SUVs. */
export function WeddingServicePage() {
  const service = getServiceByCategory("wedding");
  const list = vehicles.filter((v) => v.category === "wedding");
  const sedans = list.filter((v) => v.type.toLowerCase().includes("sedan") && v.seats <= 5);
  const suvs = list.filter((v) => !sedans.includes(v));
  const { enquiry, selectServiceContext } = useEnquiry();

  const quoteHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: "wedding",
    intent: "help",
  });

  return (
    <main id="main-content" className="rb-service-page rb-svc-wedding">
      <section className="rb-svc-editorial-hero">
        <div className="rb-container rb-svc-editorial-grid">
          <div className="rb-svc-editorial-copy">
            <p className="rb-eyebrow rb-eyebrow-dark">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1>{service.h1}</h1>
            <p>{service.lead}</p>
            <div className="rb-svc-hero-actions">
              <a
                className="button rb-btn-signal"
                href={quoteHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => selectServiceContext("wedding")}
              >
                Plan wedding transport <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button rb-btn-on-dark" to="/fleet" search={{ category: "wedding" }}>
                Browse all {list.length} listings
              </Link>
            </div>
          </div>
          <div className="rb-svc-editorial-stage">
            <span className="rb-hero-photo-tag">
              {SERVICE_ASSETS.wedding.available
                ? "Wedding & event transport"
                : "Editorial placeholder · wedding vehicle photo pending"}
            </span>
            <AssetMedia
              asset={SERVICE_ASSETS.wedding}
              priority
              className="rb-detail-img"
              fallback={<RoadbookVehicleIllustration bodyType="sedan" onDark />}
            />
          </div>
        </div>
      </section>

      <section className="rb-svc-collection" aria-labelledby="wedding-sedans-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Main arrivals
              </p>
              <h2 id="wedding-sedans-title">Flagship & luxury sedans ({sedans.length}).</h2>
            </div>
            <p className="rb-section-sub">
              4–5 seat luxury sedans recorded for bride/groom and VIP event arrivals.
            </p>
          </div>
          <div className="rb-catalogue-grid">
            {sedans.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                fleetSearch={{ category: "wedding" }}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="rb-svc-collection rb-svc-collection-alt"
        aria-labelledby="wedding-suvs-title"
      >
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Bridal party & family
              </p>
              <h2 id="wedding-suvs-title">Wedding SUVs ({suvs.length}).</h2>
            </div>
            <p className="rb-section-sub">
              5–7 seat SUVs for family convoys, receptions, and event coordination. Need guest
              coaches too? See{" "}
              <Link to="/services/group-travel" className="rb-inline-link">
                Buses &amp; Coaches
              </Link>
              .
            </p>
          </div>
          <div className="rb-catalogue-grid">
            {suvs.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                fleetSearch={{ category: "wedding" }}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceSharedGuidance service={service} />
    </main>
  );
}

/** 03 / Airport Transfers: Direction-aware (Pickup vs Drop) utility flow. */
export function AirportTransfersServicePage() {
  const service = getServiceByCategory("airport");
  const list = vehicles.filter((v) => v.category === "airport");
  const { enquiry, selectServiceContext } = useEnquiry();
  const [direction, setDirection] = useState<"pickup" | "drop">("pickup");

  const directionNote =
    direction === "pickup"
      ? "Direction: Airport pickup (RGIA to Hyderabad city)"
      : "Direction: Airport drop (Hyderabad city to RGIA)";

  const quoteHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: "airport",
    intent: "help",
    extraNotes: [directionNote],
  });

  return (
    <main id="main-content" className="rb-service-page rb-svc-airport">
      <section className="rb-svc-hero">
        <div className="rb-container rb-svc-hero-grid">
          <div>
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1>{service.h1}</h1>
            <p className="rb-pagehead-lead">{service.lead}</p>
            <div className="rb-direction-box" role="group" aria-label="Select transfer direction">
              <span className="rb-direction-label">Transfer direction for your quote:</span>
              <div className="rb-segment-group">
                <button
                  type="button"
                  className={`rb-cat-chip ${direction === "pickup" ? "rb-cat-chip-active" : ""}`}
                  aria-pressed={direction === "pickup"}
                  onClick={() => setDirection("pickup")}
                >
                  Airport pickup (RGIA → City)
                </button>
                <button
                  type="button"
                  className={`rb-cat-chip ${direction === "drop" ? "rb-cat-chip-active" : ""}`}
                  aria-pressed={direction === "drop"}
                  onClick={() => setDirection("drop")}
                >
                  Airport drop (City → RGIA)
                </button>
              </div>
            </div>
            <div className="rb-svc-hero-actions">
              <a
                className="button button-primary"
                href={quoteHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => selectServiceContext("airport")}
              >
                Request {direction} quote <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-outline" to="/fleet" search={{ category: "airport" }}>
                View in catalogue
              </Link>
            </div>
          </div>
          <div className="rb-svc-hero-well">
            <span className="rb-photo-caption">
              {SERVICE_ASSETS.airport.available
                ? service.name
                : "Type illustration · transfer photo pending"}
            </span>
            <AssetMedia
              asset={SERVICE_ASSETS.airport}
              priority
              className="rb-detail-img"
              fallback={<RoadbookVehicleIllustration bodyType="suv" />}
            />
          </div>
        </div>
      </section>

      <section className="rb-svc-collection" aria-labelledby="airport-fleet-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Transfer vehicles
              </p>
              <h2 id="airport-fleet-title">Compare 4-seat and 7-seat airport options.</h2>
            </div>
            <p className="rb-section-sub">
              Every quote button below carries your selected{" "}
              <strong>{direction === "pickup" ? "Airport pickup" : "Airport drop"}</strong> intent.
            </p>
          </div>
          <div className="rb-catalogue-grid">
            {list.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                fleetSearch={{ category: "airport" }}
                extraNotes={[directionNote]}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceSharedGuidance service={service} extraNotes={[directionNote]} />
    </main>
  );
}

/** 04 / Corporate Travel: Executive two-column spread with One-time vs Recurring toggle. */
export function CorporateServicePage() {
  const service = getServiceByCategory("corporate");
  const list = vehicles.filter((v) => v.category === "corporate");
  const { enquiry, selectServiceContext } = useEnquiry();
  const [schedule, setSchedule] = useState<"one-time" | "recurring">("one-time");

  const scheduleNote =
    schedule === "one-time"
      ? "Schedule: One-time business requirement"
      : "Schedule: Recurring corporate travel arrangement";

  const quoteHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: "corporate",
    intent: "help",
    extraNotes: [scheduleNote],
  });

  return (
    <main id="main-content" className="rb-service-page rb-svc-corporate">
      <section className="rb-svc-hero">
        <div className="rb-container rb-svc-hero-grid">
          <div>
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1>{service.h1}</h1>
            <p className="rb-pagehead-lead">{service.lead}</p>
            <div className="rb-direction-box" role="group" aria-label="Select schedule type">
              <span className="rb-direction-label">Requirement frequency:</span>
              <div className="rb-segment-group">
                <button
                  type="button"
                  className={`rb-cat-chip ${schedule === "one-time" ? "rb-cat-chip-active" : ""}`}
                  aria-pressed={schedule === "one-time"}
                  onClick={() => setSchedule("one-time")}
                >
                  One-time visit or event
                </button>
                <button
                  type="button"
                  className={`rb-cat-chip ${schedule === "recurring" ? "rb-cat-chip-active" : ""}`}
                  aria-pressed={schedule === "recurring"}
                  onClick={() => setSchedule("recurring")}
                >
                  Recurring team schedule
                </button>
              </div>
            </div>
            <div className="rb-svc-hero-actions">
              <a
                className="button button-primary"
                href={quoteHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => selectServiceContext("corporate")}
              >
                Discuss corporate travel <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link
                className="button button-outline"
                to="/fleet"
                search={{ category: "corporate" }}
              >
                View in catalogue
              </Link>
            </div>
          </div>
          <div className="rb-svc-corporate-panel">
            <p className="rb-local-meta">AMEENA TRAVELS / BUSINESS ENQUIRIES</p>
            <h2>Direct coordination without portal delays.</h2>
            <p>
              Corporate travel enquiries go straight to the Hyderabad team so vehicle class,
              reporting schedule, and billing terms can be agreed directly for your itinerary.
            </p>
            <a href={PHONE_TEL} className="rb-text-link">
              Speak directly with the team
            </a>
          </div>
        </div>
      </section>

      <section className="rb-svc-collection" aria-labelledby="corp-fleet-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Corporate fleet
              </p>
              <h2 id="corp-fleet-title">Executive sedans, SUVs, and team coaches.</h2>
            </div>
            <p className="rb-section-sub">
              Independent corporate category — separate from airport transfers — with recorded specs
              confirmed by the team.
            </p>
          </div>
          <div className="rb-catalogue-grid">
            {list.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                fleetSearch={{ category: "corporate" }}
                extraNotes={[scheduleNote]}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceSharedGuidance service={service} extraNotes={[scheduleNote]} />
    </main>
  );
}

/** 05 / Buses & Coaches: Capacity-first layout with wide coach rows and capacity scale comparison. */
export function GroupTravelServicePage() {
  const service = getServiceByCategory("bus");
  const list = vehicles.filter((v) => v.category === "bus");
  const { enquiry, selectServiceContext } = useEnquiry();

  const quoteHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: "bus",
    intent: "help",
  });

  return (
    <main id="main-content" className="rb-service-page rb-svc-coaches">
      <section className="rb-svc-hero">
        <div className="rb-container rb-svc-coach-hero">
          <div className="rb-svc-coach-copy">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1>{service.h1}</h1>
            <p className="rb-pagehead-lead">{service.lead}</p>
            <div className="rb-svc-hero-actions">
              <a
                className="button button-primary"
                href={quoteHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => selectServiceContext("bus")}
              >
                Request group quotation <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-outline" to="/fleet" search={{ category: "bus" }}>
                Browse coaches in catalogue
              </Link>
            </div>
          </div>

          <div className="rb-coach-scale" aria-label="Recorded coach seating comparison">
            <p className="rb-coach-scale-title">Recorded capacity range</p>
            {list.map((coach) => {
              const pct = Math.round((coach.seats / 40) * 100);
              return (
                <Link
                  key={coach.id}
                  to="/fleet/$vehicleId"
                  params={{ vehicleId: coach.id }}
                  className="rb-coach-tier"
                >
                  <div className="rb-coach-tier-head">
                    <strong>{coach.name}</strong>
                    <span>{coach.seats} seats</span>
                  </div>
                  <div className="rb-coach-bar" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                </Link>
              );
            })}
            <p className="rb-coach-scale-note">
              Seating counts reflect recorded listings; confirm exact configuration with the team.
            </p>
          </div>
        </div>
      </section>

      <section className="rb-svc-collection" aria-labelledby="bus-fleet-title">
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Group fleet
              </p>
              <h2 id="bus-fleet-title">Mini buses and full-size coaches ({list.length}).</h2>
            </div>
            <p className="rb-section-sub">
              Also check our{" "}
              <Link to="/services/corporate" className="rb-inline-link">
                Corporate Travel
              </Link>{" "}
              22-seat Corporate Coach for team outings.
            </p>
          </div>
          <div className="rb-catalogue-grid rb-catalogue-grid-wide">
            {list.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                variant="wide"
                fleetSearch={{ category: "bus" }}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceSharedGuidance service={service} />
    </main>
  );
}

/** 06 / Motorcycles: Rider-focused dark/paper presentation with riding-style filter tabs. */
export function MotorcyclesServicePage() {
  const service = getServiceByCategory("bike");
  const list = vehicles.filter((v) => v.category === "bike");
  const { enquiry, selectServiceContext } = useEnquiry();
  const [styleFilter, setStyleFilter] = useState<"all" | "classic" | "sport">("all");

  const visible = list.filter((v) => {
    const t = v.type.toLowerCase();
    if (styleFilter === "classic")
      return t.includes("cruiser") || t.includes("classic") || t.includes("cafe");
    if (styleFilter === "sport")
      return t.includes("super") || t.includes("naked") || t.includes("sport");
    return true;
  });

  const quoteHref = buildEnquiryWhatsappUrl({
    enquiry,
    category: "bike",
    intent: "help",
  });

  return (
    <main id="main-content" className="rb-service-page rb-svc-bikes">
      <section className="rb-svc-editorial-hero">
        <div className="rb-container rb-svc-editorial-grid">
          <div className="rb-svc-editorial-copy">
            <p className="rb-eyebrow rb-eyebrow-dark">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.eyebrow}
            </p>
            <h1>{service.h1}</h1>
            <p>{service.lead}</p>
            <div className="rb-svc-hero-actions">
              <a
                className="button rb-btn-signal"
                href={quoteHref}
                target="_blank"
                rel="noreferrer"
                onClick={() => selectServiceContext("bike")}
              >
                Request motorcycle quote <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button rb-btn-on-dark" to="/fleet" search={{ category: "bike" }}>
                Browse all {list.length} bikes
              </Link>
            </div>
          </div>
          <div className="rb-svc-editorial-stage rb-svc-bike-stage">
            <span className="rb-hero-photo-tag">
              {SERVICE_ASSETS.bike.available
                ? "Motorcycle collection"
                : "Type illustration · motorcycle photo pending"}
            </span>
            <AssetMedia
              asset={SERVICE_ASSETS.bike}
              priority
              className="rb-detail-img"
              fallback={<RoadbookVehicleIllustration bodyType="motorcycle" onDark />}
            />
          </div>
        </div>
      </section>

      <section className="rb-svc-collection" aria-labelledby="bike-fleet-title">
        <div className="rb-container">
          <div className="rb-svc-toolbar">
            <div>
              <h2 id="bike-fleet-title">Motorcycles ({visible.length}).</h2>
              <p>
                Filter by riding style—cruisers and retro classics or naked and supersport models.
              </p>
            </div>
            <div
              className="rb-segment-group"
              role="group"
              aria-label="Filter motorcycle riding style"
            >
              <button
                type="button"
                className={`rb-cat-chip ${styleFilter === "all" ? "rb-cat-chip-active" : ""}`}
                aria-pressed={styleFilter === "all"}
                onClick={() => setStyleFilter("all")}
              >
                All ({list.length})
              </button>
              <button
                type="button"
                className={`rb-cat-chip ${styleFilter === "classic" ? "rb-cat-chip-active" : ""}`}
                aria-pressed={styleFilter === "classic"}
                onClick={() => setStyleFilter("classic")}
              >
                Cruiser &amp; Classic
              </button>
              <button
                type="button"
                className={`rb-cat-chip ${styleFilter === "sport" ? "rb-cat-chip-active" : ""}`}
                aria-pressed={styleFilter === "sport"}
                onClick={() => setStyleFilter("sport")}
              >
                Sport &amp; Hypersport
              </button>
            </div>
          </div>
          <div className="rb-catalogue-grid">
            {visible.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                fleetSearch={{ category: "bike" }}
              />
            ))}
          </div>
        </div>
      </section>

      <ServiceSharedGuidance service={service} />
    </main>
  );
}

export type { ServiceCategory };
