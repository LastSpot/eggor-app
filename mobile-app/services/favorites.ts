import { supabase } from '@/lib/supabase';
import { Favorite } from '@/types/Favorite';

export const getFavorites = async (user_id: string): Promise<Favorite[]> => {
	const { data, error } = await supabase
		.from('favorites')
		.select('location_id, locations (*)')
		.eq('user_id', user_id)
		.order('name', { referencedTable: 'locations', ascending: false });
	if (error) {
		throw error;
	}
	return (data ?? []) as unknown as Favorite[];
};

export const isFavorite = async (user_id: string, location_id: number) => {
	const { count, error } = await supabase
		.from('favorites')
		.select('*', { count: 'exact', head: true })
		.eq('user_id', user_id)
		.eq('location_id', location_id);
	if (error) {
		throw error;
	}
	return (count ?? 0) > 0;
};

export const modifyFavorite = async (user_id: string, location_id: number) => {
	const { data, error } = await supabase
		.from('favorites')
		.select('id')
		.eq('user_id', user_id)
		.eq('location_id', location_id);

	if (error) {
		throw error;
	}

	const exists = data.length > 0;

	if (exists) {
		const { error: deleteError } = await supabase
			.from('favorites')
			.delete()
			.eq('id', data[0].id);
		if (deleteError) {
			throw deleteError;
		}
	} else {
		const { error: insertError } = await supabase
			.from('favorites')
			.insert({ user_id, location_id });
		if (insertError) {
			throw insertError;
		}
	}
};
