export type Location = {
  id: string;
  created_at: string;
  name: string;
  logo_url: string;
  address: string;
  location_type: string;
  location_tags: string[];
  cashback_rate: number;
  commission_rate: number;
  status: "active" | "inactive";
};

export type DisplayLocation = Omit<
  Location,
  "created_at" | "commission_rate" | "status"
>;

export type CheckInLocation = Omit<
  DisplayLocation,
  "id" | "logo_url" | "location_type" | "location_tags" | "cashback_rate"
>;
