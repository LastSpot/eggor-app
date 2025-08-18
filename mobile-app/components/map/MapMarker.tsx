import { View, Text, Pressable } from 'react-native';
import { MarkerView } from '@rnmapbox/maps';
import { useQuery } from '@tanstack/react-query';
import { getCashbackRate } from '@/services/rates';
import { CashbackRate } from '@/types/CashbackRate';
import { Location } from '@/types/Location';
import { Egg } from 'lucide-react-native';

export default function MapMarker({
	coord,
	location,
	setSelected,
	showNames,
}: {
	coord: [number, number];
	location: Location;
	setSelected: (location: Location) => void;
	showNames: boolean;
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
				<View className="items-center">
					<View className="w-10 h-10 rounded-full items-center justify-center">
						<Egg size={42} color="#ff2056" fill={'#ff2056'} />
						<Text
							className="absolute font-bold text-xs font-poppins-medium text-white p-1"
							numberOfLines={1}
							adjustsFontSizeToFit
						>
							{todaysRate ?? '0'}%
						</Text>
					</View>
					{showNames && (
						<Text
							className="mt-1 text-xs font-poppins text-black text-center max-w-[160px]"
							numberOfLines={1}
							ellipsizeMode="tail"
						>
							{location.name}
						</Text>
					)}
				</View>
			</Pressable>
		</MarkerView>
	);
}
