import { supabase } from '@/lib/supabase';

export const getMenu = async (location_id: number) => {
	const { data, error } = await supabase
		.from('menu')
		.select('menu_url')
		.eq('location_id', location_id)
		.limit(1)
		.maybeSingle();

	if (error) {
		throw error;
	}

	const raw = (data?.menu_url ?? '').trim();
	if (!raw) return '';

	// Ensure valid, absolute URL and encode safely
	const withScheme =
		raw.startsWith('http://') || raw.startsWith('https://')
			? raw
			: `https://${raw.replace(/^\/+/, '')}`;
	return encodeURI(withScheme);
};
