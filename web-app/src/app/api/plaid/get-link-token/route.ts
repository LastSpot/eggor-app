import { plaidClient } from "@/lib/plaid/client";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { link_token } = await request.json();
  try {
    const response = await plaidClient.linkTokenGet({
      link_token: link_token,
    });
    return NextResponse.json(response.data);
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}
