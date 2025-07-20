import { plaidClient } from "@/lib/plaid/client";
import { CountryCode, Products } from "plaid";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { user_id, access_token } = await request.json();
  const config = {
    user: {
      client_user_id: user_id,
    },
    client_name: "Eggor",
    ...(!access_token && {
      products: [Products.Auth, Products.Transactions, Products.Transfer],
    }),
    country_codes: [CountryCode.Us],
    language: "en",
    ...(access_token && {
      access_token: access_token,
      update: {
        account_selection_enabled: true,
      },
    }),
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
