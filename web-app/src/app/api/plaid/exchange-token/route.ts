import { plaidClient } from "@/lib/plaid/client";
import { NextResponse } from "next/server";
import { CountryCode } from "plaid";

export async function POST(request: Request) {
  const { public_token } = await request.json();
  try {
    const {
      data: { access_token, item_id },
    } = await plaidClient.itemPublicTokenExchange({
      public_token,
    });
    const {
      data: { item },
    } = await plaidClient.itemGet({
      access_token,
    });
    const { institution_id, institution_name } = item;
    const {
      data: { institution },
    } = await plaidClient.institutionsGetById({
      institution_id: institution_id!,
      country_codes: [CountryCode.Us],
      options: {
        include_optional_metadata: true,
      },
    });
    return NextResponse.json({
      access_token,
      item_id,
      institution_id,
      institution_name,
      institution_logo: institution?.logo,
      institution_color: institution?.primary_color,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to exchange token" },
      { status: 500 }
    );
  }
}
