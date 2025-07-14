import { getPayout } from "../../_actions/payouts";

export default async function PayoutPage({
  params,
}: {
  params: { id: string };
}) {
  const payout = await getPayout(params.id);
  return <div>{payout.id}</div>;
}
