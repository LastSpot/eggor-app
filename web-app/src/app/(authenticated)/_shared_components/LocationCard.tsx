import { DisplayLocation } from "@/types/Location";
import { formatPercentage } from "@/lib/utils";
import LocationImage from "@/app/(authenticated)/_shared_components/LocationImage";

export default function LocationCard({
  location,
}: {
  location: DisplayLocation;
}) {
  return (
    <div className="flex flex-col gap-1">
      <LocationImage logo_url={location.logo_url} name={location.name} />
      <h3 className="text-lg font-semibold">{location.name}</h3>
      <p className="text-xs text-[#E63946]">
        {formatPercentage(location.cashback_rate)} cashback
      </p>
    </div>
  );
}
