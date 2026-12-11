import { createFileRoute } from "@tanstack/react-router";
import { ServiceIndexPage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Rental Services in Hyderabad | Ameena Travels" },
      {
        name: "description",
        content:
          "Explore Ameena Travels' six vehicle rental services in Hyderabad: self-drive cars, wedding vehicles, airport transfers, corporate travel, buses & coaches, and motorcycles.",
      },
      { property: "og:title", content: "Rental Services in Hyderabad | Ameena Travels" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <ServiceIndexPage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
