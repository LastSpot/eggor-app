'use server';

import { createClient } from '@/lib/supabase/server';
import Stripe from 'stripe';

const stripeApiKey =
	process.env.NEXT_PUBLIC_ENVIROMENT === 'dev'
		? process.env.STRIPE_SANDBOX_KEY
		: process.env.STRIPE_PRODUCTION_KEY;

const stripe = new Stripe(String(stripeApiKey || ''));

const stripeTable =
	process.env.NEXT_PUBLIC_ENVIROMENT === 'dev' ? 'dev_stripe_customers' : 'stripe_customers';

const return_url =
	process.env.NEXT_PUBLIC_ENVIROMENT === 'dev'
		? 'http://localhost:3000'
		: process.env.NEXT_PUBLIC_URL;

const getStripeCustomer = async (): Promise<string> => {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from(stripeTable)
		.select('customer_id')
		.limit(1)
		.single();
	if (error) {
		throw new Error('Error getting stripe customer');
	}
	return data.customer_id as string;
};

export const createPortalSessionURL = async () => {
	const customer_id = await getStripeCustomer();
	if (!customer_id) {
		throw new Error('No stripe customer found');
	}

	const session = await stripe.billingPortal.sessions.create({
		customer: customer_id,
		return_url: return_url,
	});
	return session.url;
};

export const getRecentOpenInvoices = async () => {
	const customer_id = await getStripeCustomer();
	const invoices = await stripe.invoices.list({
		customer: customer_id,
		limit: 10,
		status: 'open',
	});
	return invoices.data;
};

export const getRecentPaidInvoices = async () => {
	const customer_id = await getStripeCustomer();
	const invoices = await stripe.invoices.list({
		customer: customer_id,
		limit: 10,
		status: 'paid',
	});
	return invoices.data;
};

export const getRecentVoidInvoices = async () => {
	const customer_id = await getStripeCustomer();
	const invoices = await stripe.invoices.list({
		customer: customer_id,
		limit: 10,
		status: 'void',
	});
	return invoices.data;
};

export const getRecentUncollectibleInvoices = async () => {
	const customer_id = await getStripeCustomer();
	const invoices = await stripe.invoices.list({
		customer: customer_id,
		limit: 10,
		status: 'uncollectible',
	});
	return invoices.data;
};

export const getRecentInvoices = async () => {
	const openInvoices = await getRecentOpenInvoices();
	const paidInvoices = await getRecentPaidInvoices();
	const voidInvoices = await getRecentVoidInvoices();
	const uncollectibleInvoices = await getRecentUncollectibleInvoices();

	const invoices = [
		...openInvoices,
		...paidInvoices,
		...voidInvoices,
		...uncollectibleInvoices,
	].sort((a: Stripe.Invoice, b: Stripe.Invoice) => b.created - a.created);

	return invoices.map((invoice: Stripe.Invoice) => ({
		id: invoice.id,
		amount: invoice.total,
		date: invoice.created,
		due_date: invoice.due_date,
		status: invoice.status,
	}));
};

export const getBalanceOwed = async () => {
	const customer_id = await getStripeCustomer();

	let invoices: Stripe.Invoice[] = [];
	let starting_after: string | undefined = undefined;

	do {
		const page: Stripe.ApiList<Stripe.Invoice> = await stripe.invoices.list({
			customer: customer_id,
			status: 'open',
			limit: 100,
			...(starting_after ? { starting_after } : {}),
		});
		invoices = invoices.concat(page.data);
		starting_after = page.has_more ? page.data[page.data.length - 1]?.id : undefined;
	} while (starting_after);

	const unpaidAmount = invoices.reduce((acc: number, invoice: Stripe.Invoice) => {
		const remaining = (invoice as Stripe.Invoice).amount_remaining ?? invoice.amount_due ?? 0;
		return acc + (remaining || 0);
	}, 0);

	return unpaidAmount;
};
