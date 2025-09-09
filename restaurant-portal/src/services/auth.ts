'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export const login = async (email: string, password: string) => {
	const supabase = await createClient();

	const { error } = await supabase.auth.signInWithPassword({
		email,
		password,
	});

	if (error) {
		redirect('/error');
	}

	revalidatePath('/dashboard', 'layout');
	redirect('/dashboard');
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
