import { PayoutWithLocation } from "@/types/Payout";
import PayoutCard from "./PayoutCard";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PayoutTable({
  payouts,
}: {
  payouts: PayoutWithLocation[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row justify-between">
        <h1 className="text-2xl font-bold text-[#D2042D]">Recent Payouts</h1>
        <Button
          variant="link"
          className="text-sm text-black hover:text-[#D2042D]"
        >
          <Link href="/payout">View All</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 xl:grid-cols-7 gap-2">
        {payouts.map((payout) => (
          <Link
            href={`/payout/${payout.id}`}
            key={payout.id}
            className="hover:scale-105 transition-all duration-300 w-fit"
          >
            <PayoutCard key={payout.id} payout={payout} />
          </Link>
        ))}
      </div>
    </div>
  );
}
