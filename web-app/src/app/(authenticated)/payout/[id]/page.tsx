import { getPayout } from "../../_actions/payouts";

export default async function PayoutPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payout = await getPayout(id);
  return <div>{payout.id}</div>;
}
