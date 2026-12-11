import { createFileRoute } from "@tanstack/react-router";
import { MotorcyclesServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";

const service = getServiceByCategory("bike");

export const Route = createFileRoute("/services/motorcycles")({
  head: () => ({
    meta: [
      { title: service.metaTitle },
      { name: "description", content: service.metaDescription },
      { property: "og:title", content: service.metaTitle },
      { property: "og:description", content: service.metaDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: MotorcyclesRoute,
});

function MotorcyclesRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <MotorcyclesServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
