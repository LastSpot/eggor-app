import { recentlyCheckedIn } from '@/services/check-in';
import { getCashbackRate } from '@/services/rates';
import { CashbackRate } from '@/types/CashbackRate';
import { Location } from '@/types/Location';
import { MarkerView } from '@rnmapbox/maps';
import { useQuery } from '@tanstack/react-query';
import { Check, Egg } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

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
	const { data: cashbackRate } = useQuery({
		queryKey: ['cashbackRate', location?.id],
		queryFn: async () => {
			const cashbackRates = await getCashbackRate(location?.id);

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
					(rate) => rate.weekday === currentWeekdayName,
				)?.rate ?? '0';

			return todaysRate;
		},
	});

	const { data: isCheckedIn } = useQuery({
		queryKey: ['checkedIn', location?.id],
		queryFn: () => recentlyCheckedIn(location?.id),
		staleTime: 60000,
	});

	return (
		<MarkerView
			coordinate={coord}
			allowOverlapWithPuck
		>
			<Pressable onPress={() => setSelected(location)}>
				<View className='items-center'>
					<View className='h-10 w-10 items-center justify-center rounded-full'>
						<View
							style={{
								shadowColor: '#000',
								shadowOpacity: 0.22,
								shadowRadius: 6,
								shadowOffset: { width: 0, height: 2 },
								elevation: 3,
							}}
						>
							<Egg
								size={42}
								color={'#ff0256'}
								fill={'#ff0256'}
							/>
						</View>
						{isCheckedIn && (
							<View
								style={{
									position: 'absolute',
									top: -2,
									right: -2,
									width: 18,
									height: 18,
									borderRadius: 9,
									backgroundColor: '#10b981',
									alignItems: 'center',
									justifyContent: 'center',
									borderWidth: 2,
									borderColor: '#ffffff',
									zIndex: 2,
								}}
							>
								<Check
									size={12}
									color={'#ffffff'}
								/>
							</View>
						)}
						<Text
							className='absolute p-1 font-poppins-medium text-xs font-bold text-white'
							numberOfLines={1}
							adjustsFontSizeToFit
						>
							{cashbackRate ?? '0'}%
						</Text>
					</View>
					{showNames && (
						<Text
							className='mt-1 max-w-[160px] text-center font-poppins text-xs text-black'
							numberOfLines={1}
							ellipsizeMode='tail'
						>
							{location.name}
						</Text>
					)}
				</View>
			</Pressable>
		</MarkerView>
	);
}
