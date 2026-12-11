import { createFileRoute } from "@tanstack/react-router";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { HomeSections } from "@/components/ameena/home-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vehicle Rentals in Hyderabad | Ameena Travels" },
      {
        name: "description",
        content:
          "Explore self-drive cars, wedding vehicles, airport transfers, corporate travel, coaches and motorcycles in Hyderabad. Share your requirements for a quotation.",
      },
      { property: "og:title", content: "Vehicle Rentals in Hyderabad | Ameena Travels" },
      {
        property: "og:description",
        content:
          "Explore self-drive cars, wedding vehicles, airport transfers, corporate travel, coaches and motorcycles in Hyderabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <HomeSections />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
