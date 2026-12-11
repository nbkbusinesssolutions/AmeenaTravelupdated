import { createFileRoute } from "@tanstack/react-router";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { InvalidVehicleState, VehicleDetailView } from "@/components/ameena/vehicle-detail";
import { vehicles } from "@/data/ameena-fleet";
import { getServiceByCategory } from "@/lib/ameena-services";

export const Route = createFileRoute("/fleet/$vehicleId")({
  head: ({ params }) => {
    const vehicle = vehicles.find((v) => v.id === params.vehicleId);
    if (!vehicle) {
      return {
        meta: [
          { title: "Vehicle Not Found | Ameena Travels Hyderabad" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const service = getServiceByCategory(vehicle.category);
    const title = `${vehicle.name} – ${service.name} | Ameena Travels Hyderabad`;
    const description = `Explore the ${vehicle.name} (${vehicle.type}, ${vehicle.seats} seats, ${vehicle.fuel}) listing for ${service.name} in Hyderabad and share your rental requirements for a quotation.`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
      ],
    };
  },
  component: VehicleDetailRoute,
});

function VehicleDetailRoute() {
  const { vehicleId } = Route.useParams();
  const vehicle = vehicles.find((v) => v.id === vehicleId);

  return (
    <div className="ameena-app">
      <SiteHeader />
      {vehicle ? (
        <VehicleDetailView vehicle={vehicle} />
      ) : (
        <InvalidVehicleState requestedId={vehicleId} />
      )}
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
