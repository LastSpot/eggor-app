import { NextResponse } from 'next/server';
// import { createAdminClient } from '@/lib/supabase/admin-client';

export async function POST() {
	// const adminClient = createAdminClient();
	// const { event } = await request.json();

	// if (event.webhook_type === 'TRANSACTIONS') {
	// 	const { data, error } = await adminClient.from('transactions').insert(event.data);
	// }
	return NextResponse.json({ message: 'Webhook received' });
}
