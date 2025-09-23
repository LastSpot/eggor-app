import Balance from '@/components/home/balance';
import RecentInvoices from '@/components/home/recent-invoices';
import RecentPastRates from '@/components/home/recent-past-rates';

export default function HomePage() {
	return (
		<div className='flex flex-1 flex-col gap-3 bg-white px-3 md:gap-4'>
			<h1 className='text-2xl font-bold md:text-3xl'>Overview</h1>
			<h2 className='mb-3 text-base font-semibold md:mb-5 md:text-lg'>Welcome back!</h2>
			<div className='mx-auto w-full max-w-full md:max-w-none'>
				<Balance />
			</div>
			<div className='flex flex-col justify-center gap-4 md:flex-row'>
				<RecentInvoices />
				<RecentPastRates />
			</div>
		</div>
	);
}
