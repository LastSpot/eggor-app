'use server';

import { createClient } from '@/lib/supabase/server';
import { Rate } from '@/types/rates';
import { getLocationId } from './locations';

export const getCurrentRate = async () => {
	const supabase = await createClient();
	const locationId = await getLocationId();

	const currentMonth = new Date().getMonth() + 1;
	const currentYear = new Date().getFullYear();

	const { data, error } = await supabase
		.from('rates')
		.select('rate')
		.eq('location_id', locationId)
		.eq('month', currentMonth)
		.eq('year', currentYear)
		.limit(1)
		.single();

	if (error) {
		throw new Error('Error getting current rate');
	}
	return data?.rate;
};

export const getFutureRate = async () => {
	const supabase = await createClient();
	const locationId = await getLocationId();

	const nextMonth = new Date().getMonth() === 11 ? 1 : new Date().getMonth() + 2;
	const currentYear = new Date().getFullYear();

	const { data: futureRate, error: futureRateError } = await supabase
		.from('rates')
		.select('rate')
		.eq('location_id', locationId)
		.eq('month', nextMonth)
		.eq('year', currentYear)
		.maybeSingle();

	if (futureRateError) {
		throw new Error('Error getting future rate');
	}

	if (futureRate) {
		return futureRate.rate;
	} else {
		const currentMonth = new Date().getMonth() + 1;

		const { data: currentRate, error: currentRateError } = await supabase
			.from('rates')
			.select('rate')
			.eq('location_id', locationId)
			.eq('month', currentMonth)
			.eq('year', currentYear)
			.limit(1)
			.single();

		if (currentRateError) {
			throw new Error('Error getting current rate when future rate is not found');
		}

		return currentRate?.rate;
	}
};

export const setFutureRate = async (rates: Rate[]) => {
	const supabase = await createClient();
	const locationId = await getLocationId();

	const nextMonth = new Date().getMonth() === 11 ? 1 : new Date().getMonth() + 2;
	const year = nextMonth === 1 ? new Date().getFullYear() + 1 : new Date().getFullYear();

	const { error } = await supabase.from('rates').upsert(
		{
			location_id: locationId,
			month: nextMonth,
			year: year,
			rate: rates,
		},
		{
			onConflict: 'location_id, month, year',
		},
	);

	if (error) {
		console.log(error);
		throw new Error('Error setting future rate');
	}
};
