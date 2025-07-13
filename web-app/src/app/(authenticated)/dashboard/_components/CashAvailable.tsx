import { formatCurrency } from "@/lib/utils";

export default function CashAvailable({ cash }: { cash: number }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-[#D2042D]">Total Cash Available</p>
      <h1 className="text-2xl font-bold">{formatCurrency(cash)}</h1>
    </div>
  );
}
