import { useEffect, useState, useCallback } from 'react';
import { Session } from '@supabase/supabase-js';

import { supabase } from '@/lib/supabase';

/**
 * useAuth — minimal React hook that keeps Supabase session in sync.
 *
 * Returns:
 *  - user: the current signed-in user (or null)
 *  - session: the full Supabase session object
 *  - initializing: true while the first session lookup is pending
 *  - signOut(): helper that calls `supabase.auth.signOut()`
 */
export default function useAuth() {
	const [session, setSession] = useState<Session | null>(null);
	const [initializing, setInitializing] = useState(true);

	const getSession = useCallback(async () => {
		const {
			data: { session },
		} = await supabase.auth.getSession();
		setSession(session);
		setInitializing(false);
	}, []);

	useEffect(() => {
		// Get the current session on mount
		getSession();

		// Listen for future auth state changes
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, newSession) => {
			setSession(newSession);
		});

		// Cleanup on unmount
		return () => {
			subscription.unsubscribe();
		};
	}, [getSession]);

	const signOut = async () => await supabase.auth.signOut();

	return {
		user: session?.user ?? null,
		session,
		initializing,
		signOut,
	};
}
