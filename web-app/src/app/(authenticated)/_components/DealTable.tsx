import { Button } from "@/components/ui/button";
import DealCard from "./DealCard";
import { Deal } from "@/types/Deal";
import Link from "next/link";

export default function DealTable({ deals }: { deals: Deal[] }) {
  return (
    <div className="flex flex-col gap-4 mb-4">
      <div className="flex flex-row">
        <h1 className="text-2xl font-bold">Deals</h1>
        <Button
          variant="link"
          className="text-sm text-black hover:animate-bounce"
        >
          <Link href="/deals">View All</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-7 gap-2">
        {deals.map((deal) => (
          <Link
            href={deal.link}
            key={deal.id}
            className="hover:scale-105 transition-all duration-300"
          >
            <DealCard deal={deal} />
          </Link>
        ))}
      </div>
    </div>
  );
}
