import { plaidClient } from "@/lib/plaid/client";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { access_token } = await request.json();
  try {
    const response = await plaidClient.accountsGet({
      access_token,
    });
    return NextResponse.json(response.data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to get accounts" },
      { status: 500 }
    );
  }
}
