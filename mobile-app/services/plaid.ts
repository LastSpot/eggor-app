import { api } from '@/lib/api';
import type { PlaidItem } from '@/types/Plaid';
import type { LinkSuccess } from 'react-native-plaid-link-sdk';

export const getPlaidLinkToken = async (access_token?: string) => {
	const path = access_token
		? `/plaid/create-link-token?access_token=${access_token}`
		: '/plaid/create-link-token';
	try {
		const response = await api.get(path);
		return response.data.link_token;
	} catch (error) {
		throw Error(`Failed to create link token: ${error}`);
	}
};

export const successLink = async (metadata: LinkSuccess['metadata'], public_token: string) => {
	const account_ids = metadata.accounts.map((account) => account.id);
	const institution_id = metadata.institution?.id;
	const path = '/plaid/exchange-public-token';
	try {
		await api.post(path, {
			public_token: public_token,
			institution_id: institution_id,
			account_ids: account_ids,
		});
		return;
	} catch (error) {
		throw error;
	}
};

export const getPlaidAccounts = async () => {
	const path = '/plaid/get-accounts';

	try {
		const response = await api.get<PlaidItem[]>(path);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getAccessTokenByInstitutionId = async (institution_id: string) => {
	const path = `/plaid/get-access-token?institution_id=${institution_id}`;

	try {
		const response = await api.get(path);
		return response.data;
	} catch (error) {
		throw error;
	}
};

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
