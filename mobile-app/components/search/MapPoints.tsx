import { View, Text, Pressable } from 'react-native';
import { MarkerView } from '@rnmapbox/maps';
import RestaurantModal from '../restaurant/RestaurantModal';
import { useState } from 'react';

export default function MapPoints({ locations }: { locations: any[] }) {
	const [selected, setSelected] = useState<any | null>(null);

	if (!locations || locations.length === 0) return null;

	return (
		<>
			{/* Render the restaurant modal when a marker is selected */}
			{selected && (
				<RestaurantModal
					restaurant={selected}
					visible={true}
					hideCard
					onClose={() => setSelected(null)}
					key={`modal-${selected.id}`}
				/>
			)}

			{locations.map((location, index) => {
				const id = `marker-${location.id || index}`;
				const coord: [number, number] = [
					location.longitude,
					location.latitude,
				];

				return (
					<MarkerView
						key={id}
						id={id}
						coordinate={coord}
						allowOverlapWithPuck
					>
						<Pressable onPress={() => setSelected(location)}>
							<View className="bg-[#ff2056] rounded-full p-2 items-center justify-center">
								<Text className="text-white text-xs font-bold">
									{location.name}
								</Text>
								<Text className="text-white font-bold">
									10%
								</Text>
							</View>
						</Pressable>
					</MarkerView>
				);
			})}
		</>
	);
}
