import { createFileRoute } from "@tanstack/react-router";
import { SelfDriveServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";

const service = getServiceByCategory("selfdrive");

export const Route = createFileRoute("/services/self-drive")({
  head: () => ({
    meta: [
      { title: service.metaTitle },
      { name: "description", content: service.metaDescription },
      { property: "og:title", content: service.metaTitle },
      { property: "og:description", content: service.metaDescription },
      { property: "og:type", content: "website" },
    ],
  }),
  component: SelfDriveRoute,
});

function SelfDriveRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <SelfDriveServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
