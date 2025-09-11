'use server';

import { createClient } from '@/lib/supabase/server';
import { formatPhoneNumber } from '@/lib/utils';
import { getEmail, updateEmail } from '@/services/auth';

export const getContact = async () => {
	const supabase = await createClient();

	const { data, error } = await supabase.from('contacts').select('email, phone').maybeSingle();
	if (error) {
		throw new Error('Error getting contact');
	}

	if (error) {
		throw new Error('Error getting contact');
	}

	if (!data) {
		return {
			email: await getEmail(),
			phone: '',
		};
	}
	return data;
};

export const updateContact = async (newEmail: string, newPhone: string) => {
	const formattedPhone = formatPhoneNumber(newPhone);

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	const { error } = await supabase
		.from('contacts')
		.upsert(
			{ email: newEmail, phone: formattedPhone, user_id: user?.id },
			{ onConflict: 'user_id' },
		);

	if (error) {
		throw new Error('Error updating contact');
	}

	await updateEmail(newEmail);
};
