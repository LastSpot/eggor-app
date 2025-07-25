import { plaidClient } from '@/lib/plaid/client';
import { CountryCode, Products } from 'plaid';
import { NextResponse } from 'next/server';
import { validateUser } from '@/lib/auth/utils';

export async function POST(request: Request) {
	const user = await validateUser(request);
	if (!user) {
		return NextResponse.json(
			{ error: 'Not a valid user, cannot create link token' },
			{ status: 500 }
		);
	}
	const { user_id, access_token } = await request.json();
	const config = {
		user: {
			client_user_id: user_id,
		},
		client_name: 'Eggor',
		products: access_token
			? []
			: [Products.Auth, Products.Transactions, Products.Transfer],
		country_codes: [CountryCode.Us],
		language: 'en',
		...(access_token && {
			access_token,
			update: {
				account_selection_enabled: true,
			},
		}),
		// TODO: Change to the webhook URL
		webhook: 'https://88257581a8e6.ngrok-free.app/api/plaid/webhook',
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
