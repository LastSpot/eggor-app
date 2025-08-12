import { supabase } from '@/lib/supabase';

export const getCashbackRate = async (location_id: string) => {
	const { data, error } = await supabase
		.from('rates')
		.select('cashback_rate')
		.eq('location_id', location_id)
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return data ? data.cashback_rate : null;
};
