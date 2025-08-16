import { View, Text, Pressable } from 'react-native';
import { MarkerView } from '@rnmapbox/maps';
import { useQuery } from '@tanstack/react-query';
import { getCashbackRate } from '@/services/rates';
import { CashbackRate } from '@/types/CashbackRate';
import { Location } from '@/types/Location';

export default function MapMarker({
	coord,
	location,
	setSelected,
}: {
	coord: [number, number];
	location: Location;
	setSelected: (location: Location) => void;
}) {
	const { data: todaysRate } = useQuery({
		queryKey: ['cashbackRate', String(location?.id)],
		queryFn: async () => {
			const cashbackRates = await getCashbackRate(String(location?.id));
			if (!cashbackRates) return '0';

			const weekdays = [
				'Sunday',
				'Monday',
				'Tuesday',
				'Wednesday',
				'Thursday',
				'Friday',
				'Saturday',
			];
			const currentWeekday = new Date().getDay();
			const currentWeekdayName = weekdays[currentWeekday];

			const todaysRate =
				(cashbackRates as CashbackRate[])?.find(
					(rate) => rate.weekday === currentWeekdayName
				)?.rate ?? '0';

			return todaysRate;
		},
	});

	return (
		<MarkerView coordinate={coord} allowOverlapWithPuck>
			<Pressable onPress={() => setSelected(location)}>
				<View className="bg-[#ff2056] rounded-full p-2 items-center justify-center">
					<Text className="text-white text-xs font-bold">
						{location.name}
					</Text>
					<Text className="text-white font-bold text-sm">
						{todaysRate}%
					</Text>
				</View>
			</Pressable>
		</MarkerView>
	);
}
