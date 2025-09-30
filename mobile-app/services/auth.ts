import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { capitalizeFirstLetter, devEnv } from '@/lib/utils';
import { insertBalance } from './balance';

export async function emailRegister(name: string, email: string, password: string) {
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
	if (data.user?.id) {
		await insertBalance(data.user?.id, 0);
	}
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
	const { error } = await supabase.auth.signOut({ scope: 'local' });
	if (error) {
		throw error;
	}
}

export async function updateContact(email: string, name: string) {
	const { error } = await supabase.auth.updateUser({
		email,
		data: {
			display_name: capitalizeFirstLetter(name),
		},
	});
	if (error) {
		throw error;
	}
}

export async function forgotPassword(email: string) {
	const redirectUrl = devEnv()
		? process.env.EXPO_PUBLIC_API_BASE_URL_DEV
		: process.env.EXPO_PUBLIC_WEB_URL;

	const { error } = await supabase.auth.resetPasswordForEmail(email, {
		redirectTo: `${redirectUrl}/reset-password`,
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
		await signOut();
		await api.delete(path);
	} catch (error) {
		throw error;
	}
}
