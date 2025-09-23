'use client';

import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import { getRecentInvoices } from '@/services/stripe';
import { useQuery } from '@tanstack/react-query';

const statuses = {
	draft: {
		label: 'Draft',
		color: 'text-gray-600',
	},
	open: {
		label: 'Open',
		color: 'text-yellow-600',
	},
	paid: {
		label: 'Paid',
		color: 'text-green-600',
	},
	uncollectible: {
		label: 'Uncollectible',
		color: 'text-red-600',
	},
	void: {
		label: 'Void',
		color: 'text-gray-600',
	},
};

export default function RecentInvoices() {
	const { data, isFetching } = useQuery({
		queryKey: ['recent-invoices'],
		queryFn: getRecentInvoices,
	});

	return (
		<div className='h-fit w-full rounded-md border p-4 shadow-md md:w-1/2'>
			{/* Mobile list view */}
			<div className='md:hidden'>
				<h3 className='mb-2 text-sm font-semibold'>Invoices</h3>
				{isFetching ? (
					<p className='text-muted-foreground text-center text-sm'>Getting invoices...</p>
				) : data && data.length > 0 ? (
					<div className='space-y-3'>
						{data.map((invoice) => {
							const isOverdue =
								invoice.status === 'open' &&
								invoice.due_date &&
								invoice.due_date < Math.floor(Date.now() / 1000);

							const statusMeta =
								(invoice.status &&
									statuses[invoice.status as keyof typeof statuses]) ||
								undefined;

							return (
								<div
									key={invoice.id}
									className={cn(
										'rounded-md border p-3',
										isOverdue && 'bg-red-50',
									)}
								>
									<div className='mb-2 flex items-center justify-between gap-2'>
										<div className='text-muted-foreground text-xs'>ID</div>
										<div className='min-w-0 flex-1'>
											<span className='block truncate text-xs font-medium'>
												{invoice.id}
											</span>
										</div>
									</div>
									<div className='grid grid-cols-2 gap-x-4 gap-y-2 text-sm'>
										<div>
											<div className='text-muted-foreground text-xs'>
												Status
											</div>
											<div
												className={cn(
													'text-xs font-medium',
													statusMeta?.color ?? '',
												)}
											>
												{statusMeta?.label || 'Not Available'}
											</div>
										</div>
										<div className='text-right'>
											<div className='text-muted-foreground text-xs'>
												Amount
											</div>
											<div className='font-medium'>
												{formatCurrency(invoice.amount)}
											</div>
										</div>
										<div>
											<div className='text-muted-foreground text-xs'>
												Created
											</div>
											<div>{formatDate(invoice.date)}</div>
										</div>
										<div className='text-right'>
											<div className='text-muted-foreground text-xs'>Due</div>
											<div>
												{invoice.due_date
													? formatDate(invoice.due_date)
													: 'Not Due'}
											</div>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				) : (
					<p className='text-muted-foreground text-center text-sm'>No invoices found</p>
				)}
			</div>

			{/* Desktop table view */}
			<div className='hidden md:block'>
				<Table>
					<TableCaption>A list of your recent invoices.</TableCaption>
					<TableHeader>
						<TableRow>
							<TableHead className='w-[140px] md:w-[300px]'>Invoice ID</TableHead>
							<TableHead className='w-[300px]'>Date Created</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Due Date</TableHead>
							<TableHead className='text-right'>Amount</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{isFetching ? (
							<TableRow>
								<TableCell
									colSpan={5}
									className='text-center align-middle'
								>
									Getting invoices...
								</TableCell>
							</TableRow>
						) : data && data.length > 0 ? (
							data?.map((invoice) => (
								<TableRow
									key={invoice.id}
									className={cn(
										invoice.status === 'open' &&
											invoice.due_date &&
											invoice.due_date < Math.floor(Date.now() / 1000)
											? 'bg-red-50'
											: undefined,
									)}
								>
									<TableCell className='font-semibold'>
										<span className='block max-w-[140px] truncate md:max-w-none'>
											{invoice.id}
										</span>
									</TableCell>
									<TableCell>{formatDate(invoice.date)}</TableCell>
									<TableCell
										className={cn(
											'font-medium',
											invoice.status &&
												statuses[invoice.status as keyof typeof statuses]
													?.color,
										)}
									>
										{invoice.status &&
										statuses[invoice.status as keyof typeof statuses]
											? statuses[invoice.status as keyof typeof statuses]
													.label
											: 'Not Available'}
									</TableCell>
									<TableCell>
										{invoice.due_date
											? formatDate(invoice.due_date)
											: 'Not Due'}
									</TableCell>
									<TableCell className='text-right font-medium'>
										{formatCurrency(invoice.amount)}
									</TableCell>
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={5}
									className='text-center align-middle'
								>
									No invoices found
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}
