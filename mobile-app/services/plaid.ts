import { supabase } from "@/lib/supabase";
import type {
  PlaidAccountsResponse,
  PlaidTokenExchangeResponse,
} from "@/types/Plaid";

export const getPlaidLinkToken = async (userId: string) => {
  const { data, error } = await supabase.functions.invoke(
    "create-plaid-link-token",
    {
      method: "POST",
      body: JSON.stringify({
        user_id: userId,
      }),
    }
  );
  if (error) {
    throw error;
  }
  return {
    link_token: data.link_token,
    expiration: data.expiration,
  };
};

export const exchangePublicToken = async (
  publicToken: string
): Promise<PlaidTokenExchangeResponse> => {
  const { data, error } = await supabase.functions.invoke(
    "plaid-token-exchange",
    {
      method: "POST",
      body: JSON.stringify({ publicToken: publicToken }),
    }
  );
  if (error) {
    throw error;
  }
  return data;
};

export async function getPlaidAccounts() {
  const { data: plaidToken } = await supabase
    .from("plaid_items")
    .select("access_token")
    .order("created_at", { ascending: false })
    .limit(1)
    .single();

  const { data, error } = await supabase.functions.invoke(
    "fetch-plaid-accounts",
    {
      method: "POST",
      body: JSON.stringify({
        access_token: plaidToken?.access_token,
      }),
    }
  );
  if (error) {
    throw error;
  }
  // console.log("Plaid accounts:", JSON.stringify(data.accounts));
  return data;
}
