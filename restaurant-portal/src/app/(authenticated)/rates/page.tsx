import CurrentRate from '@/components/rates/current-rate';
import FutureRate from '@/components/rates/future-rate';
import { AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function RatesPage() {
	return (
		<div className='flex flex-1 flex-col gap-4 bg-white'>
			<h1 className='text-3xl font-bold'>Rates</h1>
			<h2 className='mb-5 text-lg font-semibold'>Manage your rates</h2>
			<div className='flex h-fit flex-1 flex-col justify-between gap-4 md:flex-row'>
				<CurrentRate />
				<FutureRate />
			</div>
			<div
				className='mt-4 flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 p-3 text-amber-700'
				role='alert'
			>
				<AlertTriangle className='mt-0.5 h-4 w-4' />
				<div className='text-sm'>
					<p className='font-medium'>Set next month’s rates before month‑end</p>
					<p className='text-muted-foreground'>
						When a new month begins, your rates are locked and can’t be changed. If you
						need help or made a mistake,{' '}
						<Link
							href='https://eggor.app/contact'
							className='underline underline-offset-4'
							target='_blank'
							rel='noopener noreferrer'
						>
							contact us
						</Link>
						.
					</p>
				</div>
			</div>
		</div>
	);
}
