import { api } from '@/lib/api';

export const createPayoutTransfer = async (amount: number) => {
	console.log('createPayoutTransfer', amount);
	const path = 'payout/create-transfer';
	try {
		const response = await api.post(path, { amount });
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getCurrentPayoutAccount = async () => {
	const path = 'payout/account';
	try {
		const response = await api.get(path);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const payoutSetupStart = async () => {
	const path = '/payout/set-up';
	try {
		const response = await api.get(path);
		const link = response.data.onboarding_link;
		return link;
	} catch (error) {
		throw error;
	}
};

export const updatePayoutAccount = async () => {
	const path = '/payout/update';
	try {
		const response = await api.get(path);
		const link = response.data.update_account_link;
		return link;
	} catch (error) {
		throw error;
	}
};
