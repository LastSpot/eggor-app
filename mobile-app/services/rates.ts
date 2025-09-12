import { api } from '@/lib/api';

export const getCashbackRate = async (location_id: number) => {
	const path = `/rates/${location_id}`;
	try {
		const response = await api.get(path);
		return response.data.rate;
	} catch (error) {
		throw error;
	}
};
