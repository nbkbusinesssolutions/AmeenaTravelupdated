import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AssetMedia, RoadbookBrandEmblem } from "@/components/ameena/roadbook-graphics";
import { BRAND_ASSETS } from "@/lib/ameena-assets";
import { EMAIL, EMAIL_HREF, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/ameena";
import { enquiryDateLines, useEnquiry } from "@/lib/enquiry-context";

const baseRequestMessage =
  "Hello Ameena Travels! 👋\n\nI'd like to request a vehicle. Please share the next steps.";

const homeLinks = [
  { label: "Services", anchor: "collections" },
  { label: "How it works", anchor: "how-it-works" },
  { label: "Contact", anchor: "contact" },
];

const footerServices = [
  { id: "selfdrive" as const, label: "Self-drive cars" },
  { id: "wedding" as const, label: "Wedding & events" },
  { id: "airport" as const, label: "Airport transfers" },
  { id: "corporate" as const, label: "Corporate travel" },
  { id: "bus" as const, label: "Buses & coaches" },
  { id: "bike" as const, label: "Motorcycles" },
];

function BrandIdentity({ onDark = false }: { onDark?: boolean }) {
  return (
    <>
      <AssetMedia
        asset={BRAND_ASSETS.logo}
        priority
        className="rb-brand-logo-img"
        fallback={<RoadbookBrandEmblem />}
      />
      <span className={`brand-copy ${onDark ? "brand-copy-dark" : ""}`}>
        <strong>Ameena Travels</strong>
        <em>Hyderabad</em>
      </span>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { enquiry } = useEnquiry();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const dates = enquiryDateLines(enquiry);
  const quoteHref = whatsappLink(`${baseRequestMessage}${dates ? `\n${dates}` : ""}`);

  useEffect(() => {
    const listener = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", listener, { passive: true });
    listener();
    return () => window.removeEventListener("scroll", listener);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open) menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  const scrollBehavior = (): ScrollBehavior =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  const goToSection = async (anchor: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(anchor)?.scrollIntoView({ behavior: scrollBehavior() });
      return;
    }
    await navigate({ to: "/", hash: anchor });
    requestAnimationFrame(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: scrollBehavior() });
    });
  };

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== "Tab") return;
    const menu = menuRef.current;
    if (!menu) return;
    const focusable = [...menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const isFleetActive = location.pathname.startsWith("/fleet");

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="rb-container header-inner">
        <Link to="/" className="brand" aria-label="Ameena Travels home">
          <BrandIdentity />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            to="/fleet"
            search={{}}
            aria-current={isFleetActive ? "page" : undefined}
            className={isFleetActive ? "nav-active" : undefined}
          >
            Fleet
          </Link>
          {homeLinks.map((item) => (
            <button key={item.anchor} type="button" onClick={() => void goToSection(item.anchor)}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <a className="call-link" href={PHONE_TEL}>
            <Phone size={15} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a
            className="button button-primary header-quote-btn"
            href={quoteHref}
            target="_blank"
            rel="noreferrer"
          >
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <div
          ref={menuRef}
          id="mobile-navigation"
          className="mobile-menu"
          role="dialog"
          aria-label="Site navigation"
          onKeyDown={handleMenuKeyDown}
        >
          <Link to="/fleet" search={{}}>
            View the fleet
          </Link>
          {homeLinks.map((item) => (
            <button key={item.anchor} type="button" onClick={() => void goToSection(item.anchor)}>
              {item.label}
            </button>
          ))}
          <a className="button button-primary" href={quoteHref} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            Request a quote
          </a>
          <a className="mobile-call" href={PHONE_TEL}>
            <Phone size={17} aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { enquiry } = useEnquiry();
  const dates = enquiryDateLines(enquiry);
  const quoteHref = whatsappLink(`${baseRequestMessage}${dates ? `\n${dates}` : ""}`);

  return (
    <footer className="site-footer">
      <div className="rb-container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="brand" aria-label="Ameena Travels home">
            <BrandIdentity onDark />
          </Link>
          <p>
            Vehicle rental enquiries for weddings, self-drive plans, group travel, airport journeys,
            corporate travel, and motorcycles in Hyderabad.
          </p>
          <div className="footer-direct-links">
            <a href={quoteHref} target="_blank" rel="noreferrer">
              WhatsApp: {PHONE_DISPLAY}
            </a>
            <a href={PHONE_TEL}>Call: {PHONE_DISPLAY}</a>
          </div>
        </div>
        <div>
          <h2>Explore services</h2>
          <div className="footer-links">
            {footerServices.map((service) => (
              <Link key={service.id} to="/fleet" search={{ category: service.id }}>
                {service.label}
              </Link>
            ))}
            <Link to="/fleet" search={{}}>
              Browse all vehicles
            </Link>
          </div>
        </div>
        <div>
          <h2>Contact the team</h2>
          <p className="footer-address">
            # 16-2-492, Palton,
            <br />
            New Malakpet,
            <br />
            Hyderabad – 500036 (TS)
          </p>
          <div className="footer-links">
            <a href={EMAIL_HREF}>{EMAIL}</a>
            <a href={MAP_LINK} target="_blank" rel="noreferrer">
              Get directions on Google Maps <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="rb-container footer-bottom">
        <span>© 2026 Ameena Travels · Hyderabad (ameenatravels.online)</span>
        <span>Availability and quotations confirmed separately by the team.</span>
      </div>
    </footer>
  );
}

export function MobileContactBar() {
  const { enquiry } = useEnquiry();
  const dates = enquiryDateLines(enquiry);
  const quoteHref = whatsappLink(`${baseRequestMessage}${dates ? `\n${dates}` : ""}`);

  return (
    <nav className="rb-contact-bar" aria-label="Quick contact">
      <a className="rb-contact-bar-action" href={PHONE_TEL}>
        <Phone size={17} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        className="rb-contact-bar-action rb-contact-bar-action-primary"
        href={quoteHref}
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>Request a quote</span>
      </a>
    </nav>
  );
}
