import { Session } from '@supabase/supabase-js';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { supabase } from '@/lib/supabase';
import { signOut } from '@/services/auth';

const AUTH_SESSION_QUERY_KEY = ['auth', 'session'] as const;

async function fetchSession(): Promise<Session | null> {
	try {
		const {
			data: { session },
			error,
		} = await supabase.auth.getSession();
		if (error) {
			// Clear any bad tokens and local state
			await signOut();
			return null;
		}
		return session ?? null;
	} catch {
		// Ensure local session is cleared on unexpected errors
		await signOut();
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
		} = supabase.auth.onAuthStateChange(async (_event, newSession) => {
			// If session becomes null (revoked/expired on server), enforce logout locally
			if (!newSession) {
				await signOut();
			}
			queryClient.setQueryData(AUTH_SESSION_QUERY_KEY, newSession ?? null);
		});

		return () => subscription.unsubscribe();
	}, [queryClient]);

	useEffect(() => {
		// Periodically validate session with server to detect remote revocations
		const intervalId = setInterval(async () => {
			const {
				data: { session },
			} = await supabase.auth.getSession();
			if (!session) {
				await signOut();
				queryClient.setQueryData(AUTH_SESSION_QUERY_KEY, null);
			}
		}, 30000); // every 30s

		return () => clearInterval(intervalId);
	}, [queryClient]);

	return {
		user: session?.user ?? null,
		initializing: isLoading,
	};
}
