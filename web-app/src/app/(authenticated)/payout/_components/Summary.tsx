import { formatCurrency } from "@/lib/utils";

export default function Summary({
  payout_sum,
  payout_length,
}: {
  payout_sum: number;
  payout_length: number;
}) {
  return (
    <div className="flex flex-col gap-2 bg-primary p-4 pl-6 rounded-lg text-white">
      <p className="font-semibold">Total Payouts</p>
      <p className="font-semibold text-2xl">{formatCurrency(payout_sum)}</p>
      <p className="text-sm">{payout_length} payouts</p>
    </div>
  );
}
