import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const getEnvironment = () => {
	return process.env.EXPO_PUBLIC_ENVIRONMENT === 'prod' ? 'prod' : 'dev';
};

export function getWebURL() {
	return `https://${process.env.EXPO_PUBLIC_WEB_URL}`;
}

export function capitalizeFirstLetter(str: string) {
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

export function isValidEmail(email: string) {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(email);
}
