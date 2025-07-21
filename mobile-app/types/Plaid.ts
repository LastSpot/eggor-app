export type PlaidItem = {
  accounts: PlaidAccount[];
  item_id: string;
  institution_id: string;
  institution_name: string;
  institution_logo: string;
  institution_color: string;
};

export type PlaidAccount = {
  account_id: string;
  balances: {
    current: number;
    available: number;
  };
  holder_category: string;
  mask: string;
  name: string;
  official_name: string;
  persistent_account_id: string;
  subtype: string;
  type: string;
};
