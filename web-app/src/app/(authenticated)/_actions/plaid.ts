'use server';

import { createClient } from '@/lib/supabase/server';
import { getURL } from '@/lib/utils';
import axios from 'axios';
import { PlaidLinkOnSuccessMetadata } from 'react-plaid-link';

export const getPlaidLinkToken = async (access_token?: string) => {
	const url = `${getURL()}/api/plaid/create-token`;
	const supabase = await createClient();
	const {
		data: { session },
	} = await supabase.auth.getSession();
	if (!session) {
		throw new Error('User not found');
	}
	try {
		const response = await axios.post(
			url,
			{
				user_id: session.user.id,
				...(access_token && { access_token }),
			},
			{
				headers: {
					Authorization: `Bearer ${session.access_token}`,
				},
			}
		);
		return response.data.link_token;
	} catch (error) {
		throw error;
	}
};

export const checkLinkSession = async (
	metadata: PlaidLinkOnSuccessMetadata,
	public_token: string
) => {
	const institution_id = metadata.institution?.institution_id;
	const supabase = await createClient();
	const { data, error } = await supabase
		.from('plaid_items')
		.select('*')
		.eq('institution_id', institution_id);
	if (error) {
		throw error;
	}
	if (data.length === 0) {
		await exchangePublicToken(public_token);
	}
	return;
};

const exchangePublicToken = async (publicToken: string) => {
	const url = `${getURL()}/api/plaid/exchange-token`;
	const supabase = await createClient();
	const {
		data: { session },
	} = await supabase.auth.getSession();
	if (!session) {
		throw new Error('User not found');
	}
	try {
		const response = await axios.post(
			url,
			{
				public_token: publicToken,
			},
			{
				headers: {
					Authorization: `Bearer ${session.access_token}`,
				},
			}
		);
		const {
			access_token,
			item_id,
			institution_id,
			institution_name,
			institution_logo,
			institution_color,
		} = response.data;
		const { error } = await supabase.from('plaid_items').upsert(
			{
				user_id: session.user.id,
				institution_id,
				institution_name,
				item_id,
				access_token,
				institution_logo,
				institution_color,
			},
			{
				onConflict: 'user_id,institution_id',
			}
		);
		if (error) {
			throw error;
		}
		return;
	} catch (error) {
		throw error;
	}
};

export const getPlaidAccessToken = async (institution_id: string) => {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from('plaid_items')
		.select('*')
		.eq('institution_id', institution_id)
		.single();
	if (error) {
		throw error;
	}
	return data.access_token;
};

export const getPlaidAccounts = async () => {
	const url = `${getURL()}/api/plaid/get-accounts`;
	const supabase = await createClient();
	const { data, error } = await supabase
		.from('plaid_items')
		.select('*')
		.order('institution_name', { ascending: true });
	if (error) {
		throw error;
	}
	const {
		data: { session },
	} = await supabase.auth.getSession();
	if (!session) {
		throw new Error('User not found');
	}
	const itemData = data.map((item) => ({
		institution_id: item.institution_id,
		institution_logo: item.institution_logo,
		institution_color: item.institution_color,
		access_token: item.access_token,
	}));
	try {
		const responses = await Promise.all(
			itemData.map((item) =>
				axios.post(
					url,
					{
						access_token: item.access_token,
					},
					{
						headers: {
							Authorization: `Bearer ${session.access_token}`,
						},
					}
				)
			)
		);
		const accounts = responses.map((response) => ({
			accounts: response.data.accounts,
			item_id: response.data.item.item_id,
			institution_id: response.data.item.institution_id,
			institution_name: response.data.item.institution_name,
			institution_logo: itemData.find(
				(logo) =>
					logo.institution_id === response.data.item.institution_id
			)?.institution_logo,
			institution_color: itemData.find(
				(logo) =>
					logo.institution_id === response.data.item.institution_id
			)?.institution_color,
		}));
		return accounts;
	} catch (error) {
		throw error;
	}
};

export const unlinkBank = async (institution_id: string) => {
	const supabase = await createClient();
	const { error } = await supabase
		.from('plaid_items')
		.delete()
		.eq('institution_id', institution_id);
	if (error) {
		throw error;
	}
	return;
};
