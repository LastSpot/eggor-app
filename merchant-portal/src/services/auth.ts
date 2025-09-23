'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const getEmail = async () => {
	const supabase = await createClient();
	const { data, error } = await supabase.auth.getUser();
	if (error) {
		throw new Error('Error getting email');
	}
	return data.user?.email;
};

export const login = async (email: string, password: string) => {
	const supabase = await createClient();

	const { error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) {
		throw new Error('Login failed');
	}
};

export const logout = async () => {
	const supabase = await createClient();
	const { error } = await supabase.auth.signOut();
	if (error) {
		throw new Error('Error signing out');
	}
	revalidatePath('/');
	redirect('/');
};

export const updateEmail = async (newEmail: string) => {
	const supabase = await createClient();
	const { error } = await supabase.auth.updateUser({
		email: newEmail,
	});
	if (error) {
		throw new Error('Error updating email');
	}
};

export const updatePassword = async (newPassword: string) => {
	const supabase = await createClient();
	const { error } = await supabase.auth.updateUser({
		password: newPassword,
	});
	if (error) {
		throw new Error(error.message);
	}
};

export const updateDisplayName = async (displayName: string) => {
	const supabase = await createClient();
	const { error } = await supabase.auth.updateUser({
		data: { display_name: displayName },
	});
	if (error) {
		throw new Error('Error updating display name');
	}
};

export const forgotPassword = async (email: string) => {
	const supabase = await createClient();
	const redirectUrl =
		process.env.NEXT_PUBLIC_ENVIROMENT === 'dev'
			? 'http://localhost:3000'
			: process.env.NEXT_PUBLIC_URL;

	const { error } = await supabase.auth.resetPasswordForEmail(email, {
		redirectTo: `${redirectUrl}/callback?next=/reset-password`,
	});
	if (error) {
		throw new Error(error.message);
	}
};
