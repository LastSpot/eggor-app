import { View, Text, Pressable } from 'react-native';
import { MarkerView } from '@rnmapbox/maps';
import { useQuery } from '@tanstack/react-query';
import { getCashbackRate } from '@/services/rates';

export default function MapMarker({
	coord,
	location,
	setSelected,
}: {
	coord: [number, number];
	location: any;
	setSelected: (location: any) => void;
}) {
	const { data: cashbackRate } = useQuery({
		queryKey: ['cashbackRate', location?.id],
		queryFn: () => getCashbackRate(location?.id),
	});

	return (
		<MarkerView coordinate={coord} allowOverlapWithPuck>
			<Pressable onPress={() => setSelected(location)}>
				<View className="bg-[#ff2056] rounded-full p-2 items-center justify-center">
					<Text className="text-white text-xs font-bold">
						{location.name}
					</Text>
					<Text className="text-white font-bold">
						{cashbackRate}%
					</Text>
				</View>
			</Pressable>
		</MarkerView>
	);
}
