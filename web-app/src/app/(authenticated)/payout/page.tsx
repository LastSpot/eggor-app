import { getPayouts } from "../_actions/payouts";
import Summary from "./_components/Summary";
import Table from "./_components/Table";

export default async function PayoutPage() {
  const payouts = await getPayouts();
  const totalAmount = payouts.reduce((acc, payout) => acc + payout.amount, 0);
  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto mb-10">
      <Summary payout_sum={totalAmount} payout_length={payouts.length} />
      <Table payouts={payouts} />
    </div>
  );
}
