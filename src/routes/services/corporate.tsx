import { createFileRoute } from "@tanstack/react-router";
import { CorporateServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";

const service = getServiceByCategory("corporate");

export const Route = createFileRoute("/services/corporate")({
  head: () => ({
    meta: [
      { title: service.metaTitle },
      { name: "description", content: service.metaDescription },
      { property: "og:title", content: service.metaTitle },
      { property: "og:description", content: service.metaDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: CorporateRoute,
});

function CorporateRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <CorporateServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
