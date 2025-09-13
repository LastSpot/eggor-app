import { api } from '@/lib/api';

export const getCashbackRate = async (location_id: number) => {
	const date = new Date();
	const month = date.getMonth() + 1;
	const year = date.getFullYear();

	const path = `/rates/${location_id}?month=${month}&year=${year}`;
	try {
		const response = await api.get(path);
		return response.data.rate;
	} catch (error) {
		throw error;
	}
};
