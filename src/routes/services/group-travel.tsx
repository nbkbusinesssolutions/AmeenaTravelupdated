import { createFileRoute } from "@tanstack/react-router";
import { GroupTravelServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";

const service = getServiceByCategory("bus");

export const Route = createFileRoute("/services/group-travel")({
  head: () => ({
    meta: [
      { title: service.metaTitle },
      { name: "description", content: service.metaDescription },
      { property: "og:title", content: service.metaTitle },
      { property: "og:description", content: service.metaDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: GroupTravelRoute,
});

function GroupTravelRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <GroupTravelServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
