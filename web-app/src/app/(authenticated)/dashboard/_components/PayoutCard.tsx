import { formatCurrency } from "@/lib/utils";
import { PayoutWithLocation } from "@/types/Payout";
import LocationImage from "../../_shared_components/LocationImage";

export default function PayoutCard({ payout }: { payout: PayoutWithLocation }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="w-32 h-32 overflow-hidden rounded-lg">
        <LocationImage logo_url={payout.locations.logo_url} name={""} />
      </div>
      <p className="text-sm font-semibold">{formatCurrency(payout.amount)}</p>
    </div>
  );
}
