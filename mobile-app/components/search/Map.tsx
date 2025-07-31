import {
	StyleSheet,
	View,
	TouchableOpacity,
	useWindowDimensions,
} from 'react-native';
import Mapbox, { UserLocation, LocationPuck, Camera } from '@rnmapbox/maps';
import { useState, useEffect, useRef } from 'react';
import { Locate } from 'lucide-react-native';
import MapPoints from './MapPoints';
import { searchLocations } from '../../services/locations';
import { useLocalSearchParams } from 'expo-router/build/hooks';

Mapbox.setAccessToken(
	'pk.eyJ1IjoibGF6eWRlYnQiLCJhIjoiY21kcWY3anJwMDVwbDJqb2xtMngzYWozeiJ9.0tuFpJhvwuDLS1a7QdCPtg'
);

// Default location (Boston area)
const defaultLocation = {
	latitude: 42.347211182800606,
	longitude: -71.08167484610387,
	// Prudential Center: 42.347211182800606, -71.08167484610387
};

export default function Map() {
	const [userLocation, setUserLocation] = useState<[number, number] | null>(
		null
	);
	const [mapReady, setMapReady] = useState(false);
	const [locations, setLocations] = useState<any[]>([]);
	const cameraRef = useRef<Camera>(null);
	const { width, height } = useWindowDimensions();
	const { query } = useLocalSearchParams();

	const centerOnUserLocation = () => {
		if (userLocation && cameraRef.current) {
			cameraRef.current.setCamera({
				centerCoordinate: userLocation,
				zoomLevel: 14,
				animationDuration: 1000,
			});
		}
	};

	useEffect(() => {
		const fetchLocations = async () => {
			const data = await searchLocations(query ? (query as string) : '');
			setLocations(data);
		};
		fetchLocations();
	}, [query]);

	return (
		<View className="flex-1 justify-center items-center">
			<View className="h-full w-full relative">
				<Mapbox.MapView
					style={[styles.map, { width, height }]}
					styleURL="mapbox://styles/lazydebt/cmdqg5yfw00gp01qp5av9dmwt"
					logoEnabled={false}
					attributionEnabled={false}
					scaleBarEnabled={false}
					compassEnabled={false}
					zoomEnabled={true}
					scrollEnabled={true}
					rotateEnabled={true}
					onDidFinishLoadingMap={() => setMapReady(true)}
					gestureSettings={{
						doubleTapToZoomInEnabled: true,
						doubleTouchToZoomOutEnabled: true,
						pinchPanEnabled: true,
						pinchZoomEnabled: true,
						pinchZoomDecelerationEnabled: true,
						// IOS
						simultaneousRotateAndPinchZoomEnabled: true,
					}}
				>
					<Camera
						ref={cameraRef}
						zoomLevel={userLocation ? 14 : 10}
						centerCoordinate={
							userLocation || [
								defaultLocation.longitude,
								defaultLocation.latitude,
							]
						}
						animationMode="flyTo"
						animationDuration={1000}
					/>
					<UserLocation
						visible={true}
						showsUserHeadingIndicator={true}
						minDisplacement={0}
						onUpdate={(location) => {
							if (location?.coords) {
								setUserLocation([
									location.coords.longitude,
									location.coords.latitude,
								]);
							}
						}}
					/>
					{userLocation && (
						<LocationPuck
							visible={true}
							pulsing="default"
							puckBearing="heading"
						/>
					)}
					{mapReady && <MapPoints locations={locations} />}
				</Mapbox.MapView>

				{userLocation && (
					<TouchableOpacity
						className="absolute bottom-5 right-5 bg-white w-10 h-10 rounded-[25px] justify-center items-center shadow-lg"
						onPress={centerOnUserLocation}
						activeOpacity={0.5}
					>
						<Locate size={20} color="#ff2056" />
					</TouchableOpacity>
				)}
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	map: {
		flex: 1,
	},
});
