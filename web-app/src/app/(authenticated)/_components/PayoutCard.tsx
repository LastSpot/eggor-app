import { formatCurrency } from "@/lib/utils";
import { Payout } from "@/types/Payout";
import Image from "next/image";

export default function PayoutCard({ payout }: { payout: Payout }) {
  return (
    <div className="flex flex-col gap-2">
      <Image
        src={payout.logo}
        alt="Company Logo"
        width={160}
        height={160}
        className="object-cover rounded-lg"
      />
      <p>{formatCurrency(payout.payout)}</p>
    </div>
  );
}
