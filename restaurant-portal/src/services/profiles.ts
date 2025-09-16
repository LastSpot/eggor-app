'use server';

import { createClient } from '@/lib/supabase/server';
import { capitalizeFirstLetter, formatTagsArray, formatTagsString } from '@/lib/utils';
import { updateDisplayName } from './auth';
import { sendLocationInfoNotification } from './mail';

export const getProfile = async () => {
	const supabase = await createClient();
	const { data: profile, error: profileError } = await supabase
		.from('profiles')
		.select('name, cuisine, tags')
		.maybeSingle();
	if (profileError) {
		throw new Error('Error getting profile');
	}

	if (profile) {
		return {
			name: profile.name,
			cuisine: capitalizeFirstLetter(profile.cuisine),
			tags: formatTagsArray(profile.tags),
		};
	} else {
		return {
			name: '',
			cuisine: '',
			tags: '',
		};
	}
};

export const updateProfile = async (name: string, cuisine: string, tags: string) => {
	const formattedName = capitalizeFirstLetter(name);
	const formattedTags = formatTagsString(tags);
	const formattedCuisine = cuisine.toLowerCase();

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	const { error } = await supabase.from('profiles').upsert(
		{
			user_id: user?.id,
			name: formattedName,
			cuisine: formattedCuisine,
			tags: formattedTags,
		},
		{ onConflict: 'user_id' },
	);
	if (error) {
		throw new Error('Error updating profile');
	}

	await updateDisplayName(formattedName);

	await sendLocationInfoNotification(name, cuisine, tags);
};
