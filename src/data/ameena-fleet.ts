import audi from "@/assets/ameena/audi-luxury-u2014-mythos-black.asset.json";
import baleno from "@/assets/ameena/maruti-suzuki-baleno-u2014-nexa-blue.asset.json";
import bmw from "@/assets/ameena/bmw-luxury-u2014-alpine-white.asset.json";
import bmwWedding from "@/assets/ameena/bmw-u2014-alpine-white.asset.json";
import bus from "@/assets/ameena/40-seater-bus.asset.json";
import bullet from "@/assets/ameena/royalenfieldbullet350.asset.json";
import ertiga from "@/assets/ameena/maruti-suzuki-ertiga-u2014-splendid-silver.asset.json";
import fortunerLegender from "@/assets/ameena/toyota-fortuner-legender-u2014-dual-tone-white--black.asset.json";
import fortuner from "@/assets/ameena/toyota-fortuner-u2014-white.asset.json";
import fronx from "@/assets/ameena/maruti-suzuki-fronx-u2014-arctic-white.asset.json";
import gt650 from "@/assets/ameena/royalenfieldgt650.asset.json";
import harley from "@/assets/ameena/harleydavidson.asset.json";
import hayabusa from "@/assets/ameena/suzukigsx1300rhayabusa.asset.json";
import i20 from "@/assets/ameena/hyundai-i20-u2014-polar-white.asset.json";
import innovaCrysta from "@/assets/ameena/toyota-innova-crysta-u2014-white-pearl-crystal-shin.asset.json";
import innova from "@/assets/ameena/toyota-innova-u2014-white.asset.json";
import jaguarXf from "@/assets/ameena/jaguar-xf-u2014-santorini-black.asset.json";
import jaguarXjl from "@/assets/ameena/jaguar-xjl-u2014-metallic-emerald-green.asset.json";
import ktm from "@/assets/ameena/ktmrc390.asset.json";
import ninja from "@/assets/ameena/kawasakininjazx-10r.asset.json";
import rangeRover from "@/assets/ameena/range-rover-evoque-u2014-fuji-white.asset.json";
import swift from "@/assets/ameena/maruti-suzuki-swift-u2014-fire-red.asset.json";
import traveller from "@/assets/ameena/traveller.asset.json";
import triber from "@/assets/ameena/renault-triber-u2014-metal-mustard.asset.json";
import xl6 from "@/assets/ameena/maruti-suzuki-xl6-u2014-grandeur-grey.asset.json";
import z800 from "@/assets/ameena/kawasakiz800.asset.json";
import z900 from "@/assets/ameena/kawasakiz900.asset.json";

export type Category = "all" | "wedding" | "selfdrive" | "bus" | "airport" | "corporate" | "bike";

/**
 * Public, allowlisted vehicle shape. Only fields safe for public rendering are
 * listed here — there is no catch-all/rest field, so nothing beyond this list
 * (such as rates) can reach the fleet data, UI, or build output.
 */
export type Vehicle = {
  id: string;
  name: string;
  category: Exclude<Category, "all">;
  type: string;
  image: string;
  fuel: string;
  seats: number;
  transmission: string;
  description: string;
  features?: string[];
};

const item = (id: string, name: string, category: Vehicle["category"], type: string, image: { url: string }, fuel: string, seats: number, transmission: string, description: string, features?: string[]): Vehicle => ({ id, name, category, type, image: image.url, fuel, seats, transmission, description, ...(features ? { features } : {}) });

export const vehicles: Vehicle[] = [
  item("wedding-bmw", "BMW", "wedding", "Premium Sedan", bmwWedding, "Petrol", 4, "Auto", "German engineering for a royal celebration.", ["Chauffeur Driven", "Floral Decor"]),
  item("wedding-jaguar-xf", "Jaguar XF", "wedding", "Luxury Sedan", jaguarXf, "Diesel", 4, "Auto", "British elegance for unforgettable arrivals.", ["Chauffeur Driven", "Premium Interior"]),
  item("wedding-jaguar-xjl", "Jaguar XJL", "wedding", "Flagship Sedan", jaguarXjl, "Diesel", 4, "Auto", "Flagship luxury for the grandest occasions.", ["Chauffeur Driven", "VIP Treatment"]),
  item("wedding-fortuner", "Toyota Fortuner", "wedding", "Premium SUV", fortuner, "Diesel", 7, "Auto", "Space and presence for the bridal party.", ["Chauffeur Driven", "Wedding Decor"]),
  item("wedding-fortuner-type-3", "Toyota Fortuner Type 3", "wedding", "Premium SUV", fortuner, "Diesel", 7, "Auto", "Latest Fortuner styling with a premium package.", ["Chauffeur Driven", "Premium Package"]),
  item("wedding-legender", "Toyota Fortuner Legender", "wedding", "Luxury SUV", fortunerLegender, "Diesel", 7, "Auto", "Exclusive styling with a premium travel experience.", ["Chauffeur Driven", "Premium Sound"]),
  item("wedding-range-rover", "Range Rover Evoque", "wedding", "Luxury Compact SUV", rangeRover, "Diesel", 5, "Auto", "Make a statement at every event.", ["Chauffeur Driven", "Panoramic Roof"]),
  item("wedding-audi", "Audi", "wedding", "Premium Sedan/SUV", audi, "Petrol", 5, "Auto", "German precision for your special day.", ["Chauffeur Driven", "Wedding Package"]),
  item("sd-swift", "Maruti Swift", "selfdrive", "Hatchback", swift, "Petrol", 5, "Manual", "A city-ready hatchback for easy exploration."),
  item("sd-baleno", "Maruti Baleno", "selfdrive", "Premium Hatchback", baleno, "Petrol", 5, "Manual", "Premium hatchback design with smart features."),
  item("sd-fronx", "Maruti Fronx", "selfdrive", "Compact SUV", fronx, "Petrol", 5, "Auto", "A sporty crossover with SUV stance."),
  item("sd-i20", "Hyundai i20", "selfdrive", "Premium Hatchback", i20, "Petrol", 5, "Manual", "Sporty, comfortable, and ready for the road."),
  item("sd-ertiga", "Maruti Ertiga", "selfdrive", "MPV", ertiga, "Petrol/CNG", 7, "Manual", "A versatile family companion with seven seats."),
  item("sd-triber", "Renault Triber", "selfdrive", "Compact MPV", triber, "Petrol", 7, "Manual", "Flexible seating with generous space."),
  item("sd-xl6", "Maruti XL6", "selfdrive", "Premium MPV", xl6, "Petrol", 6, "Auto", "Six-seat comfort with captain seats."),
  item("sd-innova", "Toyota Innova", "selfdrive", "MPV", innova, "Diesel", 7, "Manual", "Reliable comfort for long road trips."),
  item("sd-innova-crysta", "Toyota Innova Crysta", "selfdrive", "Premium MPV", innovaCrysta, "Diesel", 7, "Auto", "Captain-seat comfort for every passenger."),
  item("sd-fortuner", "Toyota Fortuner", "selfdrive", "Full-Size SUV", fortuner, "Diesel", 7, "Auto", "Powerful luxury for every terrain."),
  item("bus-12", "12 Seater Mini Bus", "bus", "Mini Bus", traveller, "Diesel", 12, "Manual", "Comfortable transport for small group outings.", ["AC Available", "Luggage Space"]),
  item("bus-22", "22 Seater Coach", "bus", "Coach Bus", traveller, "Diesel", 22, "Manual", "A practical coach for family functions and tours.", ["AC", "Reclining Seats"]),
  item("bus-40", "40 Seater Luxury Coach", "bus", "Luxury Coach", bus, "Diesel", 40, "Manual", "Full-size comfort for large events and group transport.", ["Premium AC", "WiFi"]),
  item("airport-sedan", "Airport Sedan", "airport", "Premium Sedan", bmw, "Petrol", 4, "Auto", "Professional pickup and drop service."),
  item("airport-suv", "Airport SUV", "airport", "Premium SUV", fortunerLegender, "Diesel", 7, "Auto", "Extra luggage space for family travel."),
  item("airport-innova", "Airport Innova", "airport", "MPV", innova, "Diesel", 7, "Auto", "Group travel with premium comfort."),
  item("corp-sedan", "Executive Sedan", "corporate", "Premium Sedan", audi, "Petrol", 4, "Auto", "Professional travel for meetings and client visits.", ["Professional Chauffeur", "Business Ready"]),
  item("corp-suv", "Executive SUV", "corporate", "Luxury SUV", rangeRover, "Diesel", 7, "Auto", "A polished journey for clients and teams.", ["Professional Chauffeur", "Premium Comfort"]),
  item("corp-coach", "Corporate Coach", "corporate", "Coach Bus", traveller, "Diesel", 22, "Manual", "Comfortable transport for team events.", ["AC", "Team Outings"]),
  item("bike-harley", "Harley Davidson", "bike", "Cruiser", harley, "Petrol", 2, "Manual", "An iconic cruiser for an unforgettable road experience."),
  item("bike-ninja", "Kawasaki Ninja ZX-10R", "bike", "Superbike", ninja, "Petrol", 2, "Manual", "Track-ready supersport performance."),
  item("bike-z800", "Kawasaki Z800", "bike", "Naked Sport", z800, "Petrol", 2, "Manual", "An aggressive naked sport bike."),
  item("bike-z900", "Kawasaki Z900", "bike", "Naked Sport", z900, "Petrol", 2, "Manual", "A modern supernaked with explosive performance."),
  item("bike-ktm", "KTM RC 390", "bike", "Sports", ktm, "Petrol", 2, "Manual", "Lightweight handling for spirited rides."),
  item("bike-bullet", "Royal Enfield Bullet 350", "bike", "Classic", bullet, "Petrol", 2, "Manual", "A timeless classic for unrushed journeys."),
  item("bike-gt650", "Royal Enfield GT 650", "bike", "Cafe Racer", gt650, "Petrol", 2, "Manual", "A retro cafe racer with modern power."),
  item("bike-hayabusa", "Suzuki Hayabusa", "bike", "Hypersport", hayabusa, "Petrol", 2, "Manual", "Legendary speed and touring comfort."),
];

export const categories: { id: Category; name: string; description: string }[] = [
  { id: "all", name: "All", description: "Browse our complete fleet" }, { id: "wedding", name: "Wedding & Events", description: "Chauffeur-driven luxury for special occasions" }, { id: "selfdrive", name: "Self-Drive", description: "Your road, your rules" }, { id: "bus", name: "Buses & Coaches", description: "Group transport at every scale" }, { id: "airport", name: "Airport Transfers", description: "Hassle-free airport pickups and drops" }, { id: "corporate", name: "Corporate", description: "Professional transport for business" }, { id: "bike", name: "Bikes", description: "Premium motorcycles for adventure seekers" },
];
