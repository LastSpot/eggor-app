'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { sortRates } from '@/lib/utils';
import { getFutureRate, setFutureRate } from '@/services/rates';
import { Rate } from '@/types/rates';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AlertTriangle, CalendarDays } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import RateSlider from './rate-slider';

export default function FutureRate() {
	const [rates, setRates] = useState<Rate[]>([]);
	const [currentRates, setCurrentRates] = useState<Rate[]>([]);
	const [changeDetected, setChangeDetected] = useState(false);

	const { data, isFetching, isError, refetch } = useQuery({
		queryKey: ['futureRate'],
		queryFn: getFutureRate,
	});

	const { mutate, isPending } = useMutation({
		mutationFn: (rates: Rate[]) => setFutureRate(rates),
		onSuccess: () => {
			toast.success('Rates updated successfully');
			refetch();
		},
		onError: () => {
			toast.error('Error updating rates');
		},
	});

	const sortedRates = useMemo(() => sortRates(data ?? []), [data]);

	useEffect(() => {
		if (sortedRates.length > 0) {
			setRates(sortedRates);
			setCurrentRates(sortedRates);
		}
	}, [sortedRates]);

	useEffect(() => {
		if (rates.length > 0) {
			setChangeDetected(rates.some((rate, idx) => rate.total !== currentRates[idx].total));
		}
	}, [rates, currentRates]);

	return (
		<div className='w-full'>
			<Card>
				<CardHeader>
					<CardTitle className='flex flex-row items-center gap-2'>
						<CalendarDays />
						Next Month Rate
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
						rates.map((rate: Rate, idx) => (
							<RateSlider
								key={rate.weekday}
								label={rate.weekday}
								value={rate.total}
								onChange={(val) => {
									setRates((prev) => {
										const next = [...prev];
										next[idx] = {
											...next[idx],
											total: val,
											cashback: val - 1 > 0 ? val - 1 : 0,
										};
										return next;
									});
								}}
								isDisabled={isPending}
							/>
						))
					)}
					<div className='mt-4 flex justify-end'>
						<Button
							type='button'
							className='cursor-pointer'
							disabled={isFetching || isPending || !changeDetected}
							onClick={() => mutate(rates)}
						>
							{isPending ? 'Updating rates...' : 'Update rates'}
						</Button>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
