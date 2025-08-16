// Minimal Plaid types used across the mobile app

/**
 * Account balance information for a Plaid account
 */
export type PlaidBalance = {
	available?: number | null;
	current: number;
	iso_currency_code: string;
	limit?: number | null;
	unofficial_currency_code?: string | null;
};

/**
 * A single Plaid-linked account
 */
export interface PlaidAccount {
	account_id: string;
	balances: PlaidBalance;
	mask: string;
	name: string;
	official_name?: string | null;
	type: string;
	subtype: string;
	holder_category?: string | null;
}

/**
 * A Plaid item grouped by institution and its accounts
 */
export interface PlaidItem {
	institution_id: string;
	institution_name: string;
	institution_logo?: string | null; // base64 image
	institution_color?: string | null; // hex color
	access_token: string;
	accounts: PlaidAccount[];
}

// Alias to match backend naming if needed
export type GetAccountsResponse = PlaidItem;
