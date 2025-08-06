import { supabase } from '@/lib/supabase';

export const getTransactions = async () => {
	const { data, error } = await supabase
		.from('transactions')
		.select('*, locations (address)')
		.order('created_at', { ascending: false });

	if (error) {
		throw error;
	}
	return data;
};
