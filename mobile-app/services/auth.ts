import { supabase } from '@/lib/supabase';
import { capitalizeFirstLetter } from '@/lib/utils';
import { api } from '@/lib/api';

export async function emailRegister(
	name: string,
	email: string,
	password: string
) {
	const { data, error } = await supabase.auth.signUp({
		email,
		password,
		options: {
			data: {
				display_name: capitalizeFirstLetter(name),
			},
		},
	});
	if (error) {
		throw error;
	}
	await supabase.from('balance').insert({
		user_id: data.user?.id,
		balance: 0,
	});
}

export async function emailLogin(email: string, password: string) {
	const { error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});
	if (error) {
		throw error;
	}
}

export async function signOut() {
	const { error } = await supabase.auth.signOut();
	if (error) {
		throw error;
	}
}

export async function updateEmail(email: string) {
	const { error } = await supabase.auth.updateUser({
		email,
	});
	if (error) {
		throw error;
	}
}

export async function forgotPassword(email: string) {
	const { error } = await supabase.auth.resetPasswordForEmail(email, {
		redirectTo:
			'https://web.eggor.app/api/auth/callback?next=/reset-password',
	});
	if (error) {
		throw error;
	}
}

export async function updatePassword(password: string) {
	const { error } = await supabase.auth.updateUser({
		password,
	});
	if (error) {
		throw error;
	}
}

export async function deleteUser() {
	const path = '/user/delete';
	try {
		await api.delete(path);
		await supabase.auth.signOut();
	} catch (error) {
		throw error;
	}
}
