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

export const updatePayoutAccount = async (account_id: string, access_token: string) => {
	const path = '';
	try {
		const response = await api.post(path, { account_id, access_token });
		return response.data;
	} catch (error) {
		throw error;
	}
};
