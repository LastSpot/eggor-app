import { DisplayLocation } from "@/types/Location";
import LocationCard from "../../_shared_components/LocationCard";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LocationTable({
  locations,
}: {
  locations: DisplayLocation[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold text-[#D2042D]">Locations</h1>
        <Button variant="link" className="text-sm text-black">
          <Link href="/locations" className="hover:text-[#D2042D]">
            View All
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 gap-2">
        {locations.map((location) => (
          <Link
            href={`/location/${location.id}`}
            key={location.id}
            className="hover:scale-105 transition-all duration-300"
          >
            <LocationCard location={location} />
          </Link>
        ))}
      </div>
    </div>
  );
}
