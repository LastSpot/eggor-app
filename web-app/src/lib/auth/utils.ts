import { createClient } from '@/lib/supabase/server';

export const validateUser = async (request: Request) => {
	const supabase = await createClient();
	const { error } = await supabase.auth.getUser(
		request.headers.get('Authorization')?.split(' ')[1]
	);
	if (error) {
		return false;
	}
	return true;
};
