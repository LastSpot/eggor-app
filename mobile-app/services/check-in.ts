import { supabase } from '@/lib/supabase';

export const insertCheckin = async (user_id: string, location_id: string) => {
	const { error } = await supabase.from('check-in').insert({
		user_id: user_id,
		location_id: location_id,
	});
	if (error) {
		throw error;
	}
};

export const recentlyCheckedIn = async (location_id: string) => {
	const { data, error } = await supabase
		.from('check-in')
		.select('*')
		.eq('location_id', location_id)
		.order('checked_in_at', { ascending: false })
		.single();
	if (error) {
		throw error;
	}
	const currentTime = new Date();
	const checkedInTime = new Date(data.checked_in_at);
	const timeDifference = currentTime.getTime() - checkedInTime.getTime();
	const sixHoursInMs = 6 * 60 * 60 * 1000; // 6 hours in milliseconds

	if (timeDifference <= sixHoursInMs) {
		return true;
	}
	return false;
};
