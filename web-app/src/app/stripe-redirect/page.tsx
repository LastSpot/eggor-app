'use client';

import Link from 'next/link';
import { useEffect, useMemo } from 'react';

export default function PlaidRedirectPage() {
	// Deep link to your app with original query params preserved (fallback/manual open)
	const deepLink = useMemo(() => {
		if (typeof window === 'undefined') return 'eggor://account/transactions';
		const search = window.location.search || '';
		return `eggor://account/transactions${search}`;
	}, []);

	useEffect(() => {
		if (typeof window === 'undefined') return;

		// Try to auto-open the app
		const t = setTimeout(() => {
			// replace() avoids adding an extra entry in history
			window.location.replace(deepLink);
		}, 50);

		// Cleanup
		return () => clearTimeout(t);
	}, [deepLink]);

	return (
		<main className='font-poppins flex min-h-screen items-center justify-center p-6'>
			<div className='w-full max-w-md text-center'>
				<h1 className='mb-3 text-2xl font-semibold text-[#ff2056]'>Redirecting…</h1>
				<p className='text-muted-foreground mb-6'>
					If your app didn’t open automatically, tap the button below.
				</p>

				<div className='flex flex-col items-center gap-3'>
					<Link
						href={deepLink}
						className='inline-flex items-center justify-center rounded-md bg-[#ff2056] px-4 py-2 text-white hover:opacity-90'
					>
						Open Eggor app
					</Link>
				</div>

				<noscript>
					<p className='mt-6 text-sm'>
						JavaScript is disabled. You can close this tab or return to{' '}
						<Link
							href='https://web.eggor.app/'
							className='underline'
						>
							web.eggor.app
						</Link>
						.
					</p>
				</noscript>
			</div>
		</main>
	);
}
