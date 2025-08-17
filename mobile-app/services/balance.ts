import { supabase } from '@/lib/supabase';

export const getBalance = async (): Promise<number> => {
	const { data, error } = await supabase
		.from('balances')
		.select('balance')
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return (data?.balance as number) ?? 0;
};
