export type Location = {
  id: number;
  created_at: string;
  name: string;
  logo_url: string;
  address: string;
  street_address: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  type: string;
  tags: string[];
  longitude: number;
  latitude: number;
  geom: string;
  cashback_rate: number;
  commission_rate: number;
  status: "active" | "inactive";
};

export type DisplayLocation = Omit<
  Location,
  | "created_at"
  | "street_address"
  | "city"
  | "state"
  | "country"
  | "zipcode"
  | "longitude"
  | "latitude"
  | "geom"
  | "commission_rate"
  | "status"
>;
