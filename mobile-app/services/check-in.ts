import { supabase } from '@/lib/supabase';

export const insertCheckin = async (user_id: string, location_id: number) => {
	const datetime = new Date();

	const year = datetime.getFullYear();
	const month = datetime.getMonth() + 1;
	const day = datetime.getDate();

	const todayDate = `${year}-${month}-${day}`;

	const { error } = await supabase.from('check-in').insert({
		user_id: user_id,
		location_id: location_id,
		checkin_datetime: datetime,
		checkin_date: todayDate,
	});
	if (error) {
		console.error(error);
		throw new Error('Error inserting checkin');
	}
};

export const recentlyCheckedIn = async (location_id: number) => {
	const datetime = new Date();

	const year = datetime.getFullYear();
	const month = datetime.getMonth() + 1;
	const day = datetime.getDate();

	const todayDate = `${year}-${month}-${day}`;

	const { data, error } = await supabase
		.from('check-in')
		.select('id')
		.eq('location_id', location_id)
		.eq('checkin_date', todayDate)
		.limit(1)
		.maybeSingle();

	if (error) {
		console.error(error);
		throw error;
	}

	return data ? true : false;
};

export const getCheckins = async () => {
	const { data, error } = await supabase
		.from('check-in')
		.select('*, locations(name, address)')
		.order('checkin_datetime', { ascending: false });
	if (error) {
		throw error;
	}
	return data;
};
