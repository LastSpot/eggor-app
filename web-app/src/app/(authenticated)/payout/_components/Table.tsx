import { PayoutWithLocation } from "@/types/Payout";
import { Calendar } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { getStatusColor } from "@/lib/utils";
import { capitalizeFirst } from "@/lib/utils";

export default function Table({ payouts }: { payouts: PayoutWithLocation[] }) {
  return (
    <div className="flex flex-col gap-4">
      {payouts.map((payout) => (
        <Link
          key={payout.id}
          href={`/payout/${payout.id}`}
          className="flex flex-row gap-2 bg-white p-4 pl-6 rounded-lg justify-between items-center border border-gray-200 shadow-sm"
        >
          <div className="flex flex-col gap-2">
            <div className="flex flex-row gap-2 items-center">
              <Calendar size={16} />
              <div className="text-sm">{formatDate(payout.payout_date)}</div>
            </div>
            <div className="font-semibold">{formatCurrency(payout.amount)}</div>
            <div className="text-sm">Payout #{payout.id}</div>
          </div>
          <Badge
            variant="outline"
            className={`${getStatusColor(payout.status)}`}
          >
            {capitalizeFirst(payout.status)}
          </Badge>
        </Link>
      ))}
    </div>
  );
}
