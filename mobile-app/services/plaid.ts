import { supabase } from '@/lib/supabase';
import { api } from '@/lib/api';

export const getPlaidLinkToken = async (access_token?: string) => {
	const path = '/plaid/create-link-token';
	try {
		const response = await api.post(path, {
			plaid_access_token: access_token,
		});
		return response.data.link_token;
	} catch (error) {
		throw Error(`Failed to create link token: ${error}`);
	}
};

export const checkLinkSession = async (metadata: any, public_token: string) => {
	const institution_id = metadata.institution?.institution_id;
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
	const path = '/plaid/exchange-public-token';
	try {
		await api.post(path, {
			public_token: publicToken,
		});
		return;
	} catch (error) {
		throw error;
	}
};

export const getPlaidAccessToken = async (institution_id: string) => {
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

export async function getPlaidAccounts() {
	const path = '/plaid/get-accounts';

	try {
		const response = await api.get(path);
		return response.data;
	} catch (error) {
		throw error;
	}
}

export const unlinkBank = async (institution_id: string) => {
	const { error } = await supabase
		.from('plaid_items')
		.delete()
		.eq('institution_id', institution_id);
	if (error) {
		throw error;
	}
	return;
};
