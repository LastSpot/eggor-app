import { supabase } from '@/lib/supabase';

export const getTransactions = async () => {
	const { data, error } = await supabase
		.from('transactions')
		.select('*')
		.order('created_at', { ascending: false });

	if (error) {
		throw error;
	}
	return data;
};
