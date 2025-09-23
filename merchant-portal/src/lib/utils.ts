import { Rate } from '@/types/rates';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function isValidEmail(email: string) {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}

export function sortRates(rates: Rate[]) {
	const weekdayOrder = [
		'monday',
		'tuesday',
		'wednesday',
		'thursday',
		'friday',
		'saturday',
		'sunday',
	];

	return rates.slice().sort((a: Rate, b: Rate) => {
		const ai = weekdayOrder.indexOf(String(a.weekday).toLowerCase());
		const bi = weekdayOrder.indexOf(String(b.weekday).toLowerCase());
		return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
	});
}

export function capitalizeFirstLetter(str: string) {
	if (!str) return '';
	const str_split = str.split(' ');
	const capitalized = str_split.map((word) => {
		return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
	});
	return capitalized.join(' ');
}

export function formatTagsArray(tags: string[]) {
	return tags
		.filter((t) => Boolean(t && String(t).trim()))
		.map((t) => capitalizeFirstLetter(String(t)))
		.join(', ');
}

export function formatTagsString(tags: string) {
	if (!tags) return [] as string[];
	return tags
		.split(',')
		.map((t) => t.trim().toLowerCase())
		.filter(Boolean);
}

export function formatPhoneNumber(phone: string) {
	if (!phone) return '';
	const digits = String(phone).replace(/\D/g, '');
	if (digits.length !== 10) return '';
	return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function formatCurrency(amount: number) {
	return amount.toLocaleString('en-US', {
		style: 'currency',
		currency: 'USD',
	});
}

export function formatTimestamp(timestamp: number): string {
	const epochMs = timestamp < 1e12 ? timestamp * 1000 : timestamp;
	const date = new Date(epochMs);

	const timeZone = (() => {
		try {
			return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York';
		} catch {
			return 'America/New_York';
		}
	})();

	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: 'numeric',
		minute: '2-digit',
		hour12: true,
		timeZone,
		timeZoneName: 'short',
	}).format(date);
}

export function formatDate(timestamp: number) {
	const epochMs = timestamp < 1e12 ? timestamp * 1000 : timestamp;
	const date = new Date(epochMs);

	const timeZone = (() => {
		try {
			return Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/New_York';
		} catch {
			return 'America/New_York';
		}
	})();

	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone,
	}).format(date);
}

export function formatMonthYear(month: number, year: number) {
	return new Intl.DateTimeFormat('en-US', {
		month: 'short',
		year: 'numeric',
	}).format(new Date(year, month - 1, 1));
}
