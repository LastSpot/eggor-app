export type Location = {
  id: string;
  created_at: string;
  name: string;
  logo_url: string;
  address: string;
  cashback_rate: number;
  commission_rate: number;
  status: "active" | "inactive";
};

export type DisplayLocation = Omit<
  Location,
  "created_at" | "commission_rate" | "status"
>;
