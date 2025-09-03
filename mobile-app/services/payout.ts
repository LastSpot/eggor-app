import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';

export const getCurrentPayoutAccount = async () => {
	const { data, error } = await supabase
		.from('payout_accounts')
		.select('bank_name, last4')
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return data;
};

export const payoutSetupStart = async () => {
	const path = '/payout/set-up';
	try {
		const response = await api.get(path);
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

export const updatePayoutAccount = async () => {
	const path = '/payout/update-account';
	try {
		const response = await api.get(path);
		const link = response.data.update_account_link;
		const url: unknown = typeof link === 'string' ? link : link?.url;
		if (typeof url !== 'string' || !/^https?:\/\//.test(url)) {
			throw new Error('Invalid Stripe update account link');
		}
		return url;
	} catch (error) {
		throw error;
	}
};
