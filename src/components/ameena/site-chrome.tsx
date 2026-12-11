import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "@/assets/ameena/logo.asset.json";
import { EMAIL, EMAIL_HREF, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/ameena";

const requestMessage = "Hello Ameena Travels! 👋\n\nI'd like to request a vehicle. Please share the next steps.";
const homeLinks = [{ label: "Services", anchor: "collections" }, { label: "How it works", anchor: "how-it-works" }, { label: "Contact", anchor: "contact" }];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const listener = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", listener, { passive: true });
    listener();
    return () => window.removeEventListener("scroll", listener);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    if (open) menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  const goToSection = (anchor: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.location.assign(`/#${anchor}`);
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
    const focusable = [...menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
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

  return <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="rb-container header-inner">
      <Link to="/" className="brand" aria-label="Ameena Travels home">
        <img src={logo.url} alt="" />
        <span className="brand-copy"><strong>Ameena Travels</strong><em>Hyderabad</em></span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link to="/fleet" search={{}}>Fleet</Link>
        {homeLinks.map((item) => <button key={item.anchor} type="button" onClick={() => goToSection(item.anchor)}>{item.label}</button>)}
      </nav>
      <div className="header-actions">
        <a className="call-link" href={PHONE_TEL}><Phone size={15} /><span>{PHONE_DISPLAY}</span></a>
        <a className="button button-primary" href={whatsappLink(requestMessage)} target="_blank" rel="noreferrer">Request a quote <ArrowUpRight size={16} /></a>
      </div>
      <button ref={menuButtonRef} className="menu-toggle" type="button" onClick={() => setOpen((current) => !current)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div ref={menuRef} id="mobile-navigation" className="mobile-menu" role="dialog" aria-label="Site navigation" onKeyDown={handleMenuKeyDown}>
      <Link to="/fleet" search={{}}>View the fleet</Link>
      {homeLinks.map((item) => <button key={item.anchor} type="button" onClick={() => goToSection(item.anchor)}>{item.label}</button>)}
      <a className="button button-primary" href={whatsappLink(requestMessage)} target="_blank" rel="noreferrer"><MessageCircle size={18} />Request a quote</a>
      <a className="mobile-call" href={PHONE_TEL}><Phone size={17} />Call {PHONE_DISPLAY}</a>
    </div>}
  </header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="rb-container footer-grid"><div><Link to="/" className="brand"><img src={logo.url} alt="Ameena Travels" /><span className="brand-copy"><strong>Ameena Travels</strong><em>Hyderabad</em></span></Link><p>Vehicle requests for weddings, self-drive plans, group travel, airport journeys, and motorcycles in Hyderabad.</p><a href={whatsappLink(requestMessage)} target="_blank" rel="noreferrer">WhatsApp: {PHONE_DISPLAY}</a><a href={PHONE_TEL}>Call: {PHONE_DISPLAY}</a></div><div><h2>Fleet</h2><Link to="/fleet" search={{ category: "wedding" }}>Wedding & events</Link><Link to="/fleet" search={{ category: "selfdrive" }}>Self-drive cars</Link><Link to="/fleet" search={{ category: "bus" }}>Buses & coaches</Link><Link to="/fleet" search={{ category: "bike" }}>Bike rentals</Link></div><div><h2>Services</h2><Link to="/fleet" search={{ category: "airport" }}>Airport transfers</Link><Link to="/fleet" search={{ category: "corporate" }}>Corporate travel</Link><a href="/#about">About us</a><a href="/#contact">Contact</a></div><div><h2>Visit us</h2><p># 16-2-492, Palton,<br />New Malakpet,<br />Hyderabad - 500036 (TS)</p><a href={MAP_LINK} target="_blank" rel="noreferrer">Get directions on Google Maps</a><a href={EMAIL_HREF}>{EMAIL}</a></div></div><div className="rb-container footer-bottom">© 2026 Ameena Travels. All Rights Reserved. (ameenatravels.online)</div></footer>;
}

/**
 * Fixed call/quote actions for small screens (Roadbook foundation). Sits
 * below any open modal (e.g. the fleet vehicle sheet) so it never blocks it,
 * and reserves its own space at the foot of the page via `.ameena-app`'s
 * mobile padding so it never covers footer content either.
 */
export function MobileContactBar() {
  return <nav className="rb-contact-bar" aria-label="Quick contact">
    <a className="rb-contact-bar-action" href={PHONE_TEL}><Phone size={18} /><span>Call</span></a>
    <a className="rb-contact-bar-action rb-contact-bar-action-primary" href={whatsappLink(requestMessage)} target="_blank" rel="noreferrer"><MessageCircle size={18} /><span>Request a quote</span></a>
  </nav>;
}