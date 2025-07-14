import Link from "next/link";
import { searchLocations } from "../../_actions/locations";
import LocationCard from "../../_shared_components/LocationCard";

export default async function SearchTable({ query }: { query: string }) {
  const locations = await searchLocations(query);

  return (
    <div>
      {locations.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-5 xl:grid-cols-7 gap-2 p-4">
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
      ) : (
        <div className="text-center text-lg font-medium text-muted-foreground">
          No locations found
        </div>
      )}
    </div>
  );
}
