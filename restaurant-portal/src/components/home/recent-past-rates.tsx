'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatMonthYear, sortRates } from '@/lib/utils';
import { getPastRates } from '@/services/rates';
import { Rate } from '@/types/rates';
import { useQuery } from '@tanstack/react-query';

export default function RecentPastRates() {
	const { data, isFetching } = useQuery({
		queryKey: ['pastRates'],
		queryFn: getPastRates,
	});

	return (
		<div className='h-fit w-full md:w-1/2'>
			<Card className='shadow-md'>
				<CardHeader>
					<CardTitle>Past Rates</CardTitle>
				</CardHeader>
				<CardContent>
					{isFetching ? (
						<p>Loading past rates...</p>
					) : data && data.length > 0 ? (
						<div className='space-y-6'>
							{data.map((entry: { month: number; year: number; rate: Rate }) => {
								const monthLabel = formatMonthYear(entry.month, entry.year);

								const rates = Array.isArray(entry.rate)
									? sortRates(entry.rate)
									: [];
								const left = [0, 1, 2, 3].map((i) => rates[i]).filter(Boolean);
								const right = [4, 5, 6].map((i) => rates[i]).filter(Boolean);

								return (
									<div
										key={`${entry.year}-${entry.month}`}
										className='rounded-md border p-4'
									>
										<h3 className='mb-3 text-sm font-semibold'>{monthLabel}</h3>
										<div className='grid grid-cols-2 gap-4 md:gap-8'>
											<div className='space-y-2'>
												{left.map(
													(r: { weekday: string; total: number }) => (
														<div
															key={r.weekday}
															className='flex items-center justify-between'
														>
															<span className='text-muted-foreground'>
																{r.weekday.slice(0, 3)}:
															</span>
															<span>{r.total}%</span>
														</div>
													),
												)}
											</div>
											<div className='space-y-2'>
												{right.map(
													(r: { weekday: string; total: number }) => (
														<div
															key={r.weekday}
															className='flex items-center justify-between'
														>
															<span className='text-muted-foreground'>
																{r.weekday.slice(0, 3)}:
															</span>
															<span>{r.total}%</span>
														</div>
													),
												)}
											</div>
										</div>
									</div>
								);
							})}
						</div>
					) : (
						<p>No past rates found</p>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
