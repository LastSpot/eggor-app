import { supabase } from '@/lib/supabase';
import { Rate } from '@/types/Rate';

export const getCashbackRate = async (location_id: number) => {
	const { data, error } = await supabase
		.from('rates')
		.select('rate')
		.eq('location_id', location_id)
		.limit(1)
		.maybeSingle();
	if (error) {
		throw error;
	}
	return data?.rate as Rate[];
};
