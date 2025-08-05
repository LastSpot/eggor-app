import { supabase } from '@/lib/supabase';

export const getCashbackRate = async (restaurant_id: string) => {
	const { data, error } = await supabase
		.from('rates')
		.select('cashback_rate')
		.eq('location_id', restaurant_id)
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return data ? data.cashback_rate : 0;
};
