import { Rate } from '@/types/Rate';
import { clsx, type ClassValue } from 'clsx';
import { ActionSheetIOS, Alert, Linking, Platform } from 'react-native';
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

export function formatDateWithoutTime(date: string) {
	return new Date(date).toLocaleDateString('en-US', {
		month: 'long',
		day: 'numeric',
		year: 'numeric',
	});
}

export function formatDateWithTime(date: string) {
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
		(rates as Rate[])?.find((rate) => rate.weekday === currentWeekdayName)?.total ?? 0;

	return todaysRate;
}

export async function openLink(url: string) {
	try {
		const supported = await Linking.canOpenURL(url);
		if (!supported) throw new Error('Unsupported URL');

		if (Platform.OS === 'ios') {
			const isHttps = url.startsWith('https://');

			const buildUrlForBrowser = (
				browser: 'default' | 'chrome' | 'edge' | 'firefox' | 'brave' | 'ddg',
			) => {
				switch (browser) {
					case 'chrome':
						if (isHttps) return url.replace(/^https:\/\//, 'googlechromes://');
						return url.replace(/^http:\/\//, 'googlechrome://');
					case 'edge':
						if (isHttps) return url.replace(/^https:\/\//, 'microsoft-edge-https://');
						return url.replace(/^http:\/\//, 'microsoft-edge-http://');
					case 'firefox':
						return `firefox://open-url?url=${encodeURIComponent(url)}`;
					case 'brave':
						return `brave://open-url?url=${encodeURIComponent(url)}`;
					case 'ddg':
						return `ddgQuickLink://${encodeURIComponent(url)}`;
					default:
						return url;
				}
			};

			// Build concrete test URLs to check actual open capability per browser
			const buildTestUrlsForBrowser = (
				browser: 'default' | 'chrome' | 'edge' | 'firefox' | 'brave' | 'ddg',
			): string[] => {
				if (browser === 'default') return [url];
				if (browser === 'chrome') {
					return [
						url.replace(/^https:\/\//, 'googlechromes://'),
						url.replace(/^http:\/\//, 'googlechrome://'),
					];
				}
				if (browser === 'edge') {
					return [
						url.replace(/^https:\/\//, 'microsoft-edge-https://'),
						url.replace(/^http:\/\//, 'microsoft-edge-http://'),
					];
				}
				if (browser === 'firefox') {
					return [`firefox://open-url?url=${encodeURIComponent(url)}`];
				}
				if (browser === 'brave') {
					return [`brave://open-url?url=${encodeURIComponent(url)}`];
				}
				// DuckDuckGo supports multiple schemes; test both
				if (browser === 'ddg') {
					return [
						`ddgQuickLink://${encodeURIComponent(url)}`,
						`ddgLaunch://${encodeURIComponent(url)}`,
					];
				}
				return [];
			};
			const candidates: {
				key: 'default' | 'chrome' | 'edge' | 'firefox' | 'brave' | 'ddg';
				label: string;
				testUrls: string[];
			}[] = [
				{
					key: 'default',
					label: 'Default Browser',
					testUrls: buildTestUrlsForBrowser('default'),
				},
				{ key: 'chrome', label: 'Chrome', testUrls: buildTestUrlsForBrowser('chrome') },
				{ key: 'edge', label: 'Microsoft Edge', testUrls: buildTestUrlsForBrowser('edge') },
				{ key: 'firefox', label: 'Firefox', testUrls: buildTestUrlsForBrowser('firefox') },
				{ key: 'brave', label: 'Brave', testUrls: buildTestUrlsForBrowser('brave') },
				{ key: 'ddg', label: 'DuckDuckGo', testUrls: buildTestUrlsForBrowser('ddg') },
			];
			const availability = await Promise.all(
				candidates.map(async (c) => {
					try {
						for (const testUrl of c.testUrls) {
							try {
								const can = await Linking.canOpenURL(testUrl);
								if (can) return { ...c, available: true };
							} catch {
								// try next scheme
							}
						}
						return { ...c, available: false };
					} catch {
						return { ...c, available: false };
					}
				}),
			);
			const availableOptions = availability.filter((c) => c.available);
			const options = availableOptions.map((c) => c.label);
			const cancelButtonIndex = options.push('Cancel') - 1;
			const hasAlternate = availableOptions.some((c) => c.key !== 'default');
			if (hasAlternate) {
				ActionSheetIOS.showActionSheetWithOptions(
					{
						options,
						cancelButtonIndex,
						title: 'Open link with',
					},
					async (buttonIndex) => {
						if (buttonIndex === cancelButtonIndex) return;
						const chosenLabel = options[buttonIndex];
						const chosen = availability.find((c) => c.label === chosenLabel);
						const targetUrl = buildUrlForBrowser(chosen?.key ?? 'default');
						try {
							await Linking.openURL(targetUrl);
						} catch {
							Alert.alert('Could not open the selected browser');
						}
					},
				);
				return;
			}
		}
		await Linking.openURL(url);
	} catch {
		Alert.alert('Error opening link');
	}
}
