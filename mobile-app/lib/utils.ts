import { Rate } from '@/types/Rate';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function devEnv() {
	return process.env.EXPO_PUBLIC_ENVIRONMENT === 'dev';
}

export function capitalizeFirstLetter(str: string) {
	if (!str) return '';
	const str_split = str.split(' ');
	const capitalized = str_split.map((word) => {
		return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
	});
	return capitalized.join(' ');
}

export function formatCurrency(amount: number) {
	return amount.toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
	});
}

export function formatCentsDisplay(centsStr: string) {
	if (!centsStr) return '';
	const cents = parseInt(centsStr, 10);
	if (isNaN(cents)) return '';
	return (cents / 100).toFixed(2);
}

export function isValidEmail(email: string) {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

export function formatDate(date: string) {
	return new Date(date).toLocaleDateString('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	});
}

export function formatAddress(street_address: string, city: string, state: string, zip: string) {
	return `${capitalizeFirstLetter(street_address)}, ${capitalizeFirstLetter(city)}, ${state} ${zip}`;
}

export function getCurrentWeekdayRate(rates: Rate[]) {
	const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

	const currentWeekday = new Date().getDay();
	const currentWeekdayName = weekdays[currentWeekday];

	const todaysRate =
		(rates as Rate[])?.find((rate) => rate.weekday === currentWeekdayName)?.cashback ?? 0;

	return todaysRate;
}
