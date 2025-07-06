import { supabase } from "@/lib/supabase";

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

export const exchangePublicToken = async (publicToken: string) => {
  const { data, error } = await supabase.functions.invoke(
    "plaid-token-exchange",
    {
      method: "POST",
      body: JSON.stringify({ public_token: publicToken }),
    }
  );
  if (error) {
    throw error;
  }
  console.log("Plaid token exchange:", data);
  return data;
};
