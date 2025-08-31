import { supabase } from '@/lib/supabase';

export const insertBalance = async (user_id: string, balance: number) => {
	const { error } = await supabase.from('balances').insert({
		user_id: user_id,
		balance: balance,
	});
	if (error) {
		throw error;
	}
};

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
