import { Deal } from "@/types/Deal";
import { formatPercentage } from "@/lib/utils";
import Image from "next/image";

export default function DealCard({ deal }: { deal: Deal }) {
  return (
    <div className="flex flex-col">
      <Image
        width={160}
        height={160}
        src={deal.logo}
        alt={deal.brand}
        className="object-cover rounded-lg"
      />
      <h3 className="text-lg font-semibold">{deal.brand}</h3>
      <p className="text-xs text-gray-500">
        {formatPercentage(deal.cashback)} cashback
      </p>
    </div>
  );
}
