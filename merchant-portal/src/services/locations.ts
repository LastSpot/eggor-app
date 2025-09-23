'use server';

import { createClient } from '@/lib/supabase/server';
import { capitalizeFirstLetter } from '@/lib/utils';

export const getLocationId = async () => {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from('location_owners')
		.select('location_id')
		.limit(1)
		.single();
	if (error) {
		throw new Error('Error getting location ID');
	}
	return data?.location_id;
};

export const getLocationInfo = async () => {
	// const path = '';
	// try {
	// 	const response = await axios.get(path);
	// 	return response.data;
	// } catch (error) {
	// 	throw new Error('Error getting location info');
	// }
	return {
		cuisine: capitalizeFirstLetter('Italian'),
		tags: capitalizeFirstLetter('Italian, Pizza, Pasta'),
	};
};
