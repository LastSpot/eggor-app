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

			{locations.map((loc, index) => {
				const id = `marker-${loc.id || index}`;
				const coord: [number, number] = [loc.longitude, loc.latitude];

				return (
					<MarkerView
						key={id}
						id={id}
						coordinate={coord}
						allowOverlapWithPuck
					>
						<Pressable onPress={() => setSelected(loc)}>
							<View className="bg-[#ff2056] rounded-full px-2 py-1">
								<Text className="text-white text-xs font-bold">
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
