import { api } from '@/lib/api';

export const getMerchants = async () => {
	const path = '/fluz/catalog';
	try {
		const response = await api.get(path);
		return response.data;
	} catch (error) {
		throw error;
	}
};

export const getGiftcardOffers = async (merchantName: string) => {
	const path = `/fluz/offers?merchant_name=${merchantName}`;
	try {
		const response = await api.get(path);
		return response.data;
	} catch (error) {
		throw error;
	}
};
