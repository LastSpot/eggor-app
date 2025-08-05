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
		.select('checked_in_at') // only fetch the timestamp
		.eq('location_id', location_id)
		.order('checked_in_at', { ascending: false })
		.limit(1)
		.maybeSingle();

	if (error) {
		throw error;
	}

	// If no check-in record exists, the user hasn't checked in recently.
	if (!data) {
		return false;
	}

	const currentTime = new Date();
	const checkedInTime = new Date(data.checked_in_at);

	return (
		currentTime.getFullYear() === checkedInTime.getFullYear() &&
		currentTime.getMonth() === checkedInTime.getMonth() &&
		currentTime.getDate() === checkedInTime.getDate()
	);
};

export const getPastCheckins = async () => {
	const { data, error } = await supabase
		.from('check-in')
		.select('*, locations(name, address)')
		.order('checked_in_at', { ascending: false });
	if (error) {
		throw error;
	}
	return [];
};
