import RestaurantModal from '../restaurant/RestaurantModal';
import { useState } from 'react';
import MapMarker from './MapMarker';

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
					/>
				);
			})}
		</>
	);
}
