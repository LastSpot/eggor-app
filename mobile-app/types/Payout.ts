export type Payout = {
  id: string;
  user_id: string;
  location_id: string;
  amount: number;
  payout_date: string;
  status: "pending" | "paid" | "failed";
};
