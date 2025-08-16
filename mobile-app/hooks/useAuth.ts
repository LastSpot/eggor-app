import { useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';

import { supabase } from '@/lib/supabase';

const AUTH_SESSION_QUERY_KEY = ['auth', 'session'] as const;

async function fetchSession(): Promise<Session | null> {
	try {
		const {
			data: { session },
			error,
		} = await supabase.auth.getSession();
		if (error) {
			// Clear any bad tokens and local state
			await supabase.auth.signOut();
			return null;
		}
		return session ?? null;
	} catch {
		// Ensure local session is cleared on unexpected errors
		await supabase.auth.signOut();
		return null;
	}
}

export default function useAuth() {
	const queryClient = useQueryClient();

	const { data: session, isLoading } = useQuery({
		queryKey: AUTH_SESSION_QUERY_KEY,
		queryFn: fetchSession,
	});

	useEffect(() => {
		// Keep React Query cache in sync with Supabase auth changes
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, newSession) => {
			queryClient.setQueryData(
				AUTH_SESSION_QUERY_KEY,
				newSession ?? null
			);
		});
		return () => subscription.unsubscribe();
	}, [queryClient]);

	const signOut = async () => {
		await supabase.auth.signOut();
		queryClient.setQueryData(AUTH_SESSION_QUERY_KEY, null);
	};

	return {
		user: session?.user ?? null,
		accessToken: session?.access_token ?? null,
		initializing: isLoading,
		signOut,
	};
}
