'use server';

const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
import { createClient } from '@/lib/supabase/server';

const getStripeCustomer = async () => {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from('stripe_customers')
		.select('customer_id')
		.limit(1)
		.single();
	if (error) {
		throw new Error('Error getting stripe customer');
	}
	return data;
};

export const createPortalSessionURL = async () => {
	const customer_id = await getStripeCustomer();
	if (!customer_id) {
		throw new Error('No stripe customer found');
	}

	const session = await stripe.billingPortal.sessions.create({
		customer: customer_id,
		return_url: `${process.env.NEXT_PUBLIC_LANDING_URL}`,
	});
	return session.url;
};
