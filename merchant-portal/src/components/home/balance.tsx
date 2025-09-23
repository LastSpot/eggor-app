'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn, formatCurrency } from '@/lib/utils';
import { getBalanceOwed } from '@/services/stripe';
import { useQuery } from '@tanstack/react-query';
import { DollarSign } from 'lucide-react';

export default function Balance() {
	const { data } = useQuery({
		queryKey: ['balance'],
		queryFn: getBalanceOwed,
	});

	const amount = data ?? 0;
	const isOwed = amount > 0;

	return (
		<Card
			className={cn(
				'shadow-lg',
				'bg-gradient-to-r',
				isOwed
					? 'border-orange-200 from-orange-50 to-red-50'
					: 'border-green-200 from-green-50 to-emerald-50',
			)}
		>
			<CardHeader className='pb-3'>
				<CardTitle
					className={cn(
						'flex items-center gap-2 text-lg font-semibold',
						isOwed ? 'text-orange-900' : 'text-green-900',
					)}
				>
					<DollarSign
						className={cn('h-5 w-5', isOwed ? 'text-orange-900' : 'text-green-900')}
					/>
					Balance on account
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div
					className={cn(
						'mb-2 text-4xl font-bold',
						isOwed ? 'text-orange-900' : 'text-green-900',
					)}
				>
					{formatCurrency(amount)}
				</div>
				<p className={cn(isOwed ? 'text-orange-700' : 'text-green-700')}>
					Current outstanding balance
				</p>
			</CardContent>
		</Card>
	);
}
