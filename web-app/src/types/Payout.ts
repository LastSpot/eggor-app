export type Payout = {
  id: number;
  user_id: string;
  location_id: number;
  amount: number;
  payout_date: string;
  status: string;
};

export interface PayoutWithLocation extends Payout {
  locations: {
    name: string;
    logo_url: string;
  };
}
