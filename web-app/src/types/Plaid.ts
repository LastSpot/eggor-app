export interface PlaidAccount {
  account_id: string;
  balances: {
    available: number | null;
    current: number | null;
    iso_currency_code: string;
    limit: number | null;
    unofficial_currency_code: string | null;
  };
  mask: string;
  name: string;
  official_name: string | null;
  persistent_account_id?: string;
  subtype: string;
  type: string;
}

export interface PlaidAccountsResponse {
  accounts: PlaidAccount[];
  item: {
    item_id: string;
    institution_id: string;
    webhook: string;
    error: unknown;
    available_products: string[];
    billed_products: string[];
    consent_expiration_time: string | null;
    update_type: string;
  };
  request_id: string;
}

export interface PlaidTokenExchangeResponse {
  access_token: string;
  item_id: string;
  request_id: string;
}
