import { plaidClient } from "@/lib/plaid/client";
import { CountryCode, Products } from "plaid";
import { NextResponse } from "next/server";
import { getURL } from "@/lib/utils";

export async function POST(request: Request) {
  const { user_id, access_token, mobile } = await request.json();
  const config = {
    user: {
      client_user_id: user_id,
    },
    client_name: "Eggor",
    products: access_token
      ? undefined
      : [Products.Auth, Products.Transactions, Products.Transfer],
    country_codes: [CountryCode.Us],
    language: "en",
    access_token: access_token ? access_token : undefined,
    update: {
      account_selection_enabled: access_token ? true : false,
    },
    redirect_uri: mobile
      ? `${getURL()}/api/plaid/callback`
      : `${getURL()}/wallet`,
    android_package_name: mobile ? "com.eggor.mobile" : undefined,
  };
  try {
    const response = await plaidClient.linkTokenCreate(config);
    return NextResponse.json(response.data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create link token" },
      { status: 500 }
    );
  }
}
