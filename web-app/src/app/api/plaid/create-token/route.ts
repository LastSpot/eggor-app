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
      ? []
      : [Products.Auth, Products.Transactions, Products.Transfer],
    country_codes: [CountryCode.Us],
    language: "en",
    ...(access_token && {
      access_token,
      update: {
        account_selection_enabled: true,
      },
    }),
    ...(mobile && {
      redirect_uri: `${getURL()}/api/plaid/callback`, // Required for mobile OAuth
      // For iOS, you MUST provide your app's bundle identifier.
      ios_bundle_id: "com.eggorapp.eggor",
      // The android package name is for Android devices.
      android_package_name: "com.eggorapp.eggor",
    }),
  };
  try {
    const response = await plaidClient.linkTokenCreate(config);
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
