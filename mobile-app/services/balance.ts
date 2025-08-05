import { supabase } from '@/lib/supabase';

export const getBalance = async () => {
	const { data, error } = await supabase
		.from('balances')
		.select('balance')
		.limit(1)
		.single();
	if (error) {
		throw error;
	}
	return data.balance;
};
