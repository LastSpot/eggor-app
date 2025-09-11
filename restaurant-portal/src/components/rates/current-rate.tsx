'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getCurrentRate } from '@/services/rates';
import { Rate } from '@/types/rates';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, Lock } from 'lucide-react';

import { sortRates } from '@/lib/utils';
import RateSlider from './rate-slider';

export default function CurrentRate() {
	const { data, isFetching, isError } = useQuery({
		queryKey: ['currentRate'],
		queryFn: getCurrentRate,
	});

	const sortedRates = sortRates(data ?? []);

	return (
		<div className='w-full'>
			<Card>
				<CardHeader>
					<CardTitle className='flex flex-row items-center gap-2'>
						<Lock />
						Current Month Rate
					</CardTitle>
				</CardHeader>
				<CardContent className='flex flex-col space-y-4'>
					{isFetching ? (
						<div className='flex flex-col space-y-4'>
							{Array.from({ length: 7 }).map((_, i) => (
								<div
									key={i}
									className='flex flex-col space-y-2'
								>
									<Skeleton className='h-4 w-24' />
									<div className='flex w-full flex-row items-center justify-between'>
										<Skeleton className='h-2 w-full rounded-full' />
										<Skeleton className='ml-4 h-4 w-10' />
									</div>
								</div>
							))}
						</div>
					) : isError || sortedRates.length === 0 ? (
						<div
							className='border-destructive/20 bg-destructive/10 text-destructive flex items-start gap-2 rounded-md border p-3'
							role='alert'
						>
							<AlertTriangle className='mt-0.5 h-4 w-4' />
							<div className='text-sm'>
								<p className='font-medium'>We couldn&apos;t load your rates</p>
								<p className='text-muted-foreground'>
									Please refresh the page and try again. If the issue persists,
									please contact support.
								</p>
							</div>
						</div>
					) : (
						sortedRates.map((rate: Rate) => (
							<RateSlider
								key={rate.weekday}
								label={rate.weekday}
								value={rate.total}
								isDisabled={true}
							/>
						))
					)}
				</CardContent>
			</Card>
		</div>
	);
}
