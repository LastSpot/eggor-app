import { supabase } from '@/lib/supabase';
import { api } from '@/lib/api';
import { devEnv } from '@/lib/utils';
import type { LinkSuccess } from 'react-native-plaid-link-sdk';
import type { PlaidItem } from '@/types/Plaid';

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

export const checkLinkSession = async (
	metadata: LinkSuccess['metadata'],
	public_token: string
) => {
	const institution_id = metadata.institution?.id;
	const plaid_items_table = devEnv() ? 'dev_plaid_items' : 'plaid_items';

	const { data, error } = await supabase
		.from(plaid_items_table)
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
	const plaid_items_table = devEnv() ? 'dev_plaid_items' : 'plaid_items';

	const { data, error } = await supabase
		.from(plaid_items_table)
		.select('*')
		.eq('institution_id', institution_id)
		.single();
	if (error) {
		throw error;
	}
	return data.access_token;
};

export async function getPlaidAccounts(): Promise<PlaidItem[]> {
	const path = '/plaid/get-accounts';

	try {
		const response = await api.get<PlaidItem[]>(path);
		return response.data;
	} catch (error) {
		throw error;
	}
}

export const unlinkBank = async (institution_id: string) => {
	const path = '/plaid/unlink-item';

	try {
		await api.post(path, {
			institution_id,
		});
		return;
	} catch (error) {
		throw error;
	}
};
