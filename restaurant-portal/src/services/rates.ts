'use server';

import { createClient } from '@/lib/supabase/server';
import { Rate } from '@/types/rates';
import { getEmail } from './auth';
import { getLocationId } from './locations';
import { sendRateChangeNotification } from './mail';

export const getPastRate = async (
	locationId: number,
	currentMonth: number,
	currentYear: number,
) => {
	const supabase = await createClient();

	const pastMonth = currentMonth === 1 ? 12 : currentMonth - 1;
	const yearOfPastMonth = pastMonth === 12 ? currentYear - 1 : currentYear;

	const { data, error } = await supabase
		.from('rates')
		.select('rate')
		.eq('location_id', locationId)
		.eq('month', pastMonth)
		.eq('year', yearOfPastMonth)
		.limit(1)
		.single();

	if (error) {
		console.log(error);
		throw new Error('Error getting past rate');
	}
	return data?.rate;
};

export const getPastRates = async () => {
	const supabase = await createClient();
	const locationId = await getLocationId();

	const now = new Date();
	let month = now.getMonth() + 1; // 1-12
	let year = now.getFullYear();

	const targets: { month: number; year: number }[] = [];
	for (let i = 0; i < 6; i++) {
		month -= 1;
		if (month === 0) {
			month = 12;
			year -= 1;
		}
		targets.push({ month, year });
	}

	const orFilter = targets.map((t) => `and(month.eq.${t.month},year.eq.${t.year})`).join(',');

	const { data, error } = await supabase
		.from('rates')
		.select('month, year, rate')
		.eq('location_id', locationId)
		.or(orFilter)
		.order('year', { ascending: false })
		.order('month', { ascending: false });

	if (error) {
		console.log(error);
		throw new Error('Error getting past rates');
	}

	return data ?? [];
};

export const getCurrentRateFromPastRate = async (
	month: number,
	year: number,
	locationId: number,
) => {
	const supabase = await createClient();
	const pastRate = await getPastRate(locationId, month, year);

	const { data, error } = await supabase
		.from('rates')
		.insert({
			location_id: locationId,
			month: month,
			year: year,
			rate: pastRate,
		})
		.select('rate')
		.limit(1)
		.single();

	if (error) {
		throw new Error('Error getting current rate from past rate');
	}
	return data?.rate;
};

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
		.maybeSingle();

	if (error) {
		throw new Error('Error getting current rate');
	}

	if (data) {
		return data?.rate;
	} else {
		return await getCurrentRateFromPastRate(currentMonth, currentYear, locationId);
	}
};

export const getFutureRateFromCurrentRate = async (
	month: number,
	year: number,
	locationId: number,
) => {
	const supabase = await createClient();
	const currentRate = await getCurrentRate();

	const { data, error } = await supabase
		.from('rates')
		.insert({
			location_id: locationId,
			month: month,
			year: year,
			rate: currentRate,
		})
		.select('rate')
		.limit(1)
		.single();

	if (error) {
		throw new Error('Error getting future rate from current rate');
	}
	return data?.rate;
};

export const getFutureRate = async () => {
	const supabase = await createClient();
	const locationId = await getLocationId();

	const nextMonth = new Date().getMonth() === 11 ? 1 : new Date().getMonth() + 2;
	const yearOfNextMonth =
		nextMonth === 1 ? new Date().getFullYear() + 1 : new Date().getFullYear();

	const { data, error } = await supabase
		.from('rates')
		.select('rate')
		.eq('location_id', locationId)
		.eq('month', nextMonth)
		.eq('year', yearOfNextMonth)
		.maybeSingle();

	if (error) {
		throw new Error('Error getting future rate');
	}

	if (data) {
		return data.rate;
	} else {
		return await getFutureRateFromCurrentRate(nextMonth, yearOfNextMonth, locationId);
	}
};

export const setFutureRate = async (rates: Rate[]) => {
	const supabase = await createClient();
	const locationId = await getLocationId();

	const nextMonth = new Date().getMonth() === 11 ? 1 : new Date().getMonth() + 2;
	const year = nextMonth === 1 ? new Date().getFullYear() + 1 : new Date().getFullYear();

	const { error } = await supabase
		.from('rates')
		.update({
			rate: rates,
		})
		.eq('location_id', locationId)
		.eq('month', nextMonth)
		.eq('year', year);

	if (error) {
		console.log(error);
		throw new Error('Error setting future rate');
	}

	const email = await getEmail();
	if (email) {
		await sendRateChangeNotification(email, rates);
	}
};
