import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Fuel, MessageCircle, Search, Settings2, UsersRound, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { AssetMedia, RoadbookVehicleIllustration } from "@/components/ameena/roadbook-graphics";
import { categories, type Category, vehicles } from "@/data/ameena-fleet";
import { resolveFleetAsset } from "@/lib/ameena-assets";
import { PHONE_TEL, whatsappLink } from "@/lib/ameena";
import { enquiryDateLines, useEnquiry } from "@/lib/enquiry-context";

export const Route = createFileRoute("/fleet")({
  validateSearch: (search: Record<string, unknown>) => ({
    ...(typeof search["category"] === "string" ? { category: search["category"] } : {}),
    ...(typeof search["vehicle"] === "string" ? { vehicle: search["vehicle"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Explore Vehicle Rentals | Ameena Travels Hyderabad" },
      {
        name: "description",
        content:
          "Browse Ameena Travels' wedding cars, self-drive vehicles, buses, airport transfers, corporate travel, and bike rentals in Hyderabad.",
      },
      { property: "og:title", content: "Explore Vehicle Rentals | Ameena Travels Hyderabad" },
      {
        property: "og:description",
        content: "Browse cars, coaches, airport transfers, and motorcycles from Ameena Travels.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FleetPage,
});

function FleetPage() {
  const { category: categoryFromUrl, vehicle: vehicleFromUrl } = Route.useSearch();
  const navigate = useNavigate({ from: "/fleet" });
  const { enquiry } = useEnquiry();
  const initialCategory = categories.some((item) => item.id === categoryFromUrl)
    ? (categoryFromUrl as Category)
    : "all";
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    vehicleFromUrl && vehicles.some((vehicle) => vehicle.id === vehicleFromUrl)
      ? vehicleFromUrl
      : null,
  );
  const detailSheetRef = useRef<HTMLElement>(null);
  const withDates = (base: string) => {
    const dates = enquiryDateLines(enquiry);
    return `${base}${dates ? `\n${dates}` : ""}`;
  };
  const selectedVehicle = useMemo(
    () => vehicles.find((vehicle) => vehicle.id === selectedId),
    [selectedId],
  );
  const filtered = useMemo(
    () =>
      vehicles.filter(
        (vehicle) =>
          (activeCategory === "all" || vehicle.category === activeCategory) &&
          `${vehicle.name} ${vehicle.type}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [activeCategory, query],
  );

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);
  useEffect(() => {
    if (selectedId) detailSheetRef.current?.focus();
  }, [selectedId]);

  const selectCategory = (value: Category) => {
    setActiveCategory(value);
    void navigate({ to: "/fleet", search: value === "all" ? {} : { category: value } });
  };
  const resetFilters = () => {
    setQuery("");
    selectCategory("all");
  };

  return (
    <div className="ameena-app">
      <SiteHeader />
      <main id="main-content" className="fleet-page">
        <section className="fleet-hero">
          <div className="site-container">
            <p className="eyebrow">Vehicle directory</p>
            <h1>Find the right vehicle.</h1>
            <p>
              Browse by journey type, search the collection, then request the vehicle you want to
              discuss.
            </p>
            <label className="fleet-search">
              <Search size={19} aria-hidden="true" />
              <span className="sr-only">Search the vehicle fleet</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by vehicle or type"
              />
            </label>
          </div>
        </section>
        <section className="category-bar" aria-label="Fleet categories">
          <div className="site-container category-list">
            {categories.map((category) => (
              <button
                type="button"
                key={category.id}
                onClick={() => selectCategory(category.id)}
                className={category.id === activeCategory ? "category-active" : ""}
                aria-pressed={category.id === activeCategory}
              >
                <span>{category.name}</span>
                <small>
                  {category.id === "all"
                    ? vehicles.length
                    : vehicles.filter((vehicle) => vehicle.category === category.id).length}
                </small>
              </button>
            ))}
          </div>
        </section>
        <section className="fleet-results">
          <div className="site-container">
            <div className="fleet-results-heading">
              <p>{categories.find((item) => item.id === activeCategory)?.description}</p>
              <span>
                {filtered.length} {filtered.length === 1 ? "vehicle" : "vehicles"}
              </span>
            </div>
            {filtered.length ? (
              <div className="vehicle-grid">
                {filtered.map((vehicle) => {
                  const asset = resolveFleetAsset(vehicle.image, vehicle.type, vehicle.category);
                  return (
                    <article key={vehicle.id} className="vehicle-card">
                      <div className="vehicle-card-media">
                        <span className="rb-photo-caption">
                          {asset.available ? vehicle.type : "Type illustration · photo pending"}
                        </span>
                        <AssetMedia
                          asset={asset}
                          className="vehicle-card-img"
                          fallback={
                            <RoadbookVehicleIllustration
                              bodyType={asset.bodyType ?? "sedan"}
                              compact
                            />
                          }
                        />
                      </div>
                      <div className="vehicle-card-body">
                        <span className="vehicle-type">{vehicle.type}</span>
                        <h2>{vehicle.name}</h2>
                        <p className="vehicle-description">{vehicle.description}</p>
                        <div className="vehicle-specs">
                          <span>
                            <Fuel size={14} aria-hidden="true" />
                            {vehicle.fuel}
                          </span>
                          <span>
                            <UsersRound size={14} aria-hidden="true" />
                            {vehicle.seats} seats
                          </span>
                          <span>
                            <Settings2 size={14} aria-hidden="true" />
                            {vehicle.transmission}
                          </span>
                        </div>
                        <div className="vehicle-card-bottom">
                          <button
                            type="button"
                            className="vehicle-detail-trigger"
                            onClick={() => setSelectedId(vehicle.id)}
                          >
                            Details <ArrowUpRight size={15} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-results">
                <p>No vehicles match that search.</p>
                <button type="button" onClick={resetFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>
        <section className="fleet-help">
          <div className="site-container">
            <p className="eyebrow">Need something specific?</p>
            <h2>Start with a request.</h2>
            <p>Tell the team the vehicle or journey type you have in mind.</p>
            <div className="button-row">
              <a
                className="button button-primary"
                href={whatsappLink(
                  withDates(
                    "Hello Ameena Travels! 👋\n\nI need help finding the right vehicle. Please share the next steps.",
                  ),
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Request a quote
              </a>
              <a className="button button-outline" href={PHONE_TEL}>
                Call the team
              </a>
            </div>
          </div>
        </section>
      </main>
      {selectedVehicle && (
        <div
          className="fleet-sheet-backdrop"
          role="presentation"
          onMouseDown={() => setSelectedId(null)}
        >
          <section
            ref={detailSheetRef}
            className="fleet-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicle-sheet-title"
            onMouseDown={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === "Escape") setSelectedId(null);
            }}
            tabIndex={-1}
          >
            <button
              type="button"
              className="sheet-close"
              onClick={() => setSelectedId(null)}
              aria-label="Close vehicle details"
            >
              <X aria-hidden="true" />
            </button>
            <div className="fleet-sheet-media">
              <AssetMedia
                asset={resolveFleetAsset(
                  selectedVehicle.image,
                  selectedVehicle.type,
                  selectedVehicle.category,
                )}
                className="fleet-sheet-img"
                fallback={
                  <RoadbookVehicleIllustration
                    bodyType={
                      resolveFleetAsset(
                        selectedVehicle.image,
                        selectedVehicle.type,
                        selectedVehicle.category,
                      ).bodyType ?? "sedan"
                    }
                  />
                }
              />
            </div>
            <div className="fleet-sheet-content">
              <span className="vehicle-type">{selectedVehicle.type}</span>
              <h2 id="vehicle-sheet-title">{selectedVehicle.name}</h2>
              <p>{selectedVehicle.description}</p>
              <dl>
                <div>
                  <dt>Fuel</dt>
                  <dd>{selectedVehicle.fuel}</dd>
                </div>
                <div>
                  <dt>Seats</dt>
                  <dd>{selectedVehicle.seats}</dd>
                </div>
                <div>
                  <dt>Transmission</dt>
                  <dd>{selectedVehicle.transmission}</dd>
                </div>
              </dl>
              {selectedVehicle.features && (
                <ul>
                  {selectedVehicle.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              )}
              <div className="fleet-sheet-footer">
                <a
                  className="button button-primary"
                  href={whatsappLink(
                    withDates(
                      `Hello Ameena Travels! 👋\n\nI'd like to request the *${selectedVehicle.name}*.\n\nPlease share the next steps.`,
                    ),
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Request this vehicle
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
