import { Payout } from "@/types/Payout";
import PayoutCard from "./PayoutCard";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PayoutTable({ payouts }: { payouts: Payout[] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row">
        <h1 className="text-2xl font-bold">Recent Payouts</h1>
        <Button
          variant="link"
          className="text-sm text-black hover:animate-bounce"
        >
          <Link href="/payouts">View All</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 gap-2">
        {payouts.map((payout) => (
          <Link
            href={payout.link}
            key={payout.id}
            className="hover:scale-105 transition-all duration-300"
          >
            <PayoutCard key={payout.id} payout={payout} />
          </Link>
        ))}
      </div>
    </div>
  );
}
