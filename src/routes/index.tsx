import { createFileRoute } from "@tanstack/react-router";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { HomeSections } from "@/components/ameena/home-sections";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Ameena Travels | Premium Car Rental in Hyderabad" }, { name: "description", content: "Ameena Travels offers chauffeur-driven cars, self-drive vehicles, wedding transport, airport transfers, buses, and premium bike rentals in Hyderabad." }, { property: "og:title", content: "Ameena Travels | Premium Car Rental in Hyderabad" }, { property: "og:description", content: "Premium chauffeur, self-drive, wedding, airport, corporate, coach, and bike rental experiences in Hyderabad." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Home,
});

function Home() { return <div className="ameena-app"><SiteHeader /><HomeSections /><SiteFooter /><MobileContactBar /></div>; }
