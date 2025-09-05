import { Session, User } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

import { supabase } from '@/lib/supabase';

export default function useAuth() {
	const [user, setUser] = useState<User | null>(null);
	const [initializing, setInitializing] = useState(true);

	useEffect(() => {
		let isMounted = true;

		// Load initial session
		const loadInitialSession = async () => {
			try {
				const {
					data: { session },
				} = await supabase.auth.getSession();
				if (!isMounted) return;
				setUser(session?.user ?? null);
			} catch {
				if (!isMounted) return;
				setUser(null);
			} finally {
				if (!isMounted) return;
				setInitializing(false);
			}
		};

		loadInitialSession();

		// Listen for future auth state changes
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange((_event, newSession: Session | null) => {
			setUser(newSession?.user ?? null);
		});

		return () => {
			isMounted = false;
			subscription.unsubscribe();
		};
	}, []);

	return { user, initializing };
}
