export type Transaction = {
	id: string;
	created_at: string;
	amount: number;
	cashback_amount: number;
	cashback_rate: number;
	authorized_date: string;
	location_name: string;
	street_address: string;
	city: string;
	state: string;
	zipcode: string;
	country: string;
};
