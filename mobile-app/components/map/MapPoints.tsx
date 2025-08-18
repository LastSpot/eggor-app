import RestaurantModal from '../restaurant/RestaurantModal';
import { useState } from 'react';
import MapMarker from './MapMarker';
import { Location } from '@/types/Location';

export default function MapPoints({
	locations,
	showNames,
}: {
	locations: Location[];
	showNames: boolean;
}) {
	const [selected, setSelected] = useState<Location | null>(null);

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

			{locations.map((location: Location, index: number) => {
				const id = index;
				const coord: [number, number] = [
					location.longitude,
					location.latitude,
				];

				return (
					<MapMarker
						key={id}
						coord={coord}
						location={location}
						setSelected={setSelected}
						showNames={showNames}
					/>
				);
			})}
		</>
	);
}
