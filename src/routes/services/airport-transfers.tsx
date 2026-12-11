import { createFileRoute } from "@tanstack/react-router";
import { AirportTransfersServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";

const service = getServiceByCategory("airport");

export const Route = createFileRoute("/services/airport-transfers")({
  head: () => ({
    meta: [
      { title: service.metaTitle },
      { name: "description", content: service.metaDescription },
      { property: "og:title", content: service.metaTitle },
      { property: "og:description", content: service.metaDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: AirportRoute,
});

function AirportRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <AirportTransfersServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
