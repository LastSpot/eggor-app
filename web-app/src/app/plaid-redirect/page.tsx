'use client';

import Link from 'next/link';
import { useEffect, useMemo } from 'react';

export default function PlaidRedirectPage() {
	// Deep link to your app with original query params preserved (fallback/manual open)
	const deepLink = useMemo(() => {
		if (typeof window === 'undefined') return 'eggor://plaid-redirect';
		const search = window.location.search || '';
		return `eggor://plaid-redirect${search}`;
	}, []);

	useEffect(() => {
		// Helpful for verifying OAuth/Link redirect params in Safari
		if (typeof window !== 'undefined') {
			console.log('[Plaid Redirect] location:', window.location.href);
		}
	}, []);

	return (
		<main className='flex min-h-screen items-center justify-center p-6'>
			<div className='w-full max-w-md text-center'>
				<h1 className='mb-3 text-2xl font-semibold'>Redirecting…</h1>
				<p className='text-muted-foreground mb-6'>
					If your app didn’t open automatically, tap the button below.
				</p>

				<div className='flex flex-col items-center gap-3'>
					<Link
						href={deepLink}
						className='bg-foreground text-background inline-flex items-center justify-center rounded-md px-4 py-2 hover:opacity-90'
					>
						Open Eggor app
					</Link>
					<Link
						href='/'
						className='text-primary text-sm underline underline-offset-4'
					>
						Return to website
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
