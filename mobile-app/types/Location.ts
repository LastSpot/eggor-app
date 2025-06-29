export type Location = {
  id: string;
  created_at: string;
  name: string;
  address: string;
  cashback_rate: number;
  commission_rate: number;
  status: "active" | "inactive";
};
