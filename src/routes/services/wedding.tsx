import { createFileRoute } from "@tanstack/react-router";
import { WeddingServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";

const service = getServiceByCategory("wedding");

export const Route = createFileRoute("/services/wedding")({
  head: () => ({
    meta: [
      { title: service.metaTitle },
      { name: "description", content: service.metaDescription },
      { property: "og:title", content: service.metaTitle },
      { property: "og:description", content: service.metaDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: WeddingRoute,
});

function WeddingRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <WeddingServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
