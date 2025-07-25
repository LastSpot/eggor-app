import { plaidClient } from '@/lib/plaid/client';
import { NextResponse } from 'next/server';
import { validateUser } from '@/lib/auth/utils';

export async function POST(request: Request) {
	const { access_token } = await request.json();
	const user = await validateUser(request);
	if (!user) {
		return NextResponse.json(
			{ error: 'Not a valid user, cannot get accounts' },
			{ status: 500 }
		);
	}
	try {
		const response = await plaidClient.accountsGet({
			access_token,
		});
		return NextResponse.json(response.data);
	} catch (error) {
		console.error(error);
		return NextResponse.json(
			{ error: 'Failed to get accounts' },
			{ status: 500 }
		);
	}
}
