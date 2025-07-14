import { getLocationById } from "@/app/(authenticated)/_actions/locations";
import LocationImage from "@/app/(authenticated)/_shared_components/LocationImage";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function LocationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const locationId = parseInt(id);

  if (isNaN(locationId)) {
    notFound();
  }

  let location;
  try {
    location = await getLocationById(locationId);
  } catch (error) {
    console.error("Error fetching location:", error);
    notFound();
  }

  if (!location) {
    notFound();
  }

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="absolute md:left-45 left-5">
        <Link href="/search">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full shadow-sm hover:bg-[#D2042D] hover:text-white cursor-pointer"
          >
            <ArrowLeft size={20} />
          </Button>
        </Link>
      </div>

      {/* Header with Logo */}
      <div className="flex flex-col items-center py-8 px-4">
        {/* Logo */}
        <div className="mb-4">
          <LocationImage logo_url={location.logo_url} name={location.name} />
        </div>

        {/* Name */}
        <h1 className="text-3xl font-bold text-foreground text-center mb-2">
          {location.name}
        </h1>

        {/* Location Type */}
        <p className="text-lg text-muted-foreground text-center mb-4">
          {capitalizeFirstLetter(location.location_type)}
        </p>

        {/* Address */}
        <p className="text-lg text-muted-foreground text-center mb-4">
          {location.address}
        </p>

        {/* Cashback Badge */}
        <div className="rounded-full bg-[#F1AEB5] px-4 py-2">
          <span className="text-[#E63946] font-semibold text-lg">
            Up to {location.cashback_rate}% cashback
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6">
        {/* Details Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-foreground">Details</h2>

          <div className="grid gap-6">
            {/* Name */}
            <div className="p-4 rounded-lg">
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Name
              </h3>
              <p className="text-lg text-foreground">{location.name}</p>
            </div>

            {/* Address */}
            <div className="p-4 rounded-lg">
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Address
              </h3>
              <p className="text-lg text-foreground">{location.address}</p>
            </div>

            {/* Location Type */}
            <div className="p-4 rounded-lg">
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Type
              </h3>
              <p className="text-lg text-foreground">
                {capitalizeFirstLetter(location.location_type)}
              </p>
            </div>

            {/* Cashback Rate */}
            <div className="p-4 rounded-lg">
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                Cashback Rate
              </h3>
              <p className="text-lg text-foreground font-semibold">
                {location.cashback_rate}%
              </p>
            </div>

            {/* Tags */}
            {location.location_tags && location.location_tags.length > 0 && (
              <div className="p-4 rounded-lg">
                <h3 className="text-sm font-medium text-muted-foreground mb-2">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {location.location_tags.map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-secondary text-secondary-foreground rounded-md text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* How it Works Section */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            How it Works
          </h2>
          <div className="bg-card p-6 rounded-lg border">
            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </span>
                <p className="text-foreground">
                  Visit this location and make a purchase
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </span>
                <p className="text-foreground">
                  Use your registered payment method
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </span>
                <p className="text-foreground">
                  Earn up to {location.cashback_rate}% cashback automatically
                </p>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  4
                </span>
                <p className="text-foreground">
                  Cashback will be credited to your wallet
                </p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
