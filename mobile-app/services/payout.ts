import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';

export const getCurrentPayoutAccount = async () => {
	const { data, error } = await supabase
		.from('payout_accounts')
		.select('plaid_account_id, plaid_account_mask, institution_name')
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return data;
};

export const payoutSetupCheck = async () => {
	const { data, error } = await supabase
		.from('stripe_accounts')
		.select('account_id')
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return data ? true : false;
};

export const payoutSetupStart = async (
	account_id: string,
	access_token: string,
	institution_name: string,
) => {
	const path = '/payout/set-up';
	try {
		const response = await api.post(path, { account_id, access_token, institution_name });
		const link = response.data.onboarding_link;
		const url: unknown = typeof link === 'string' ? link : link?.url;
		if (typeof url !== 'string' || !/^https?:\/\//.test(url)) {
			throw new Error('Invalid Stripe onboarding link');
		}
		return url;
	} catch (error) {
		throw error;
	}
};

export const updatePayoutAccount = async (
	account_id: string,
	access_token: string,
	institution_name: string,
) => {
	const path = '/payout/update-account';
	try {
		const response = await api.post(path, { account_id, access_token, institution_name });
		return response.data;
	} catch (error) {
		throw error;
	}
};
