import {
	StyleSheet,
	View,
	TouchableOpacity,
	useWindowDimensions,
} from 'react-native';
import Mapbox, { UserLocation, LocationPuck, Camera } from '@rnmapbox/maps';
import { useState, useEffect, useRef } from 'react';
import { Locate, Plus, Minus } from 'lucide-react-native';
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
	const hasCenteredRef = useRef(false);
	const { width, height } = useWindowDimensions();
	const [zoomLevel, setZoomLevel] = useState(10);
	const { query } = useLocalSearchParams();

	useEffect(() => {
		setZoomLevel(userLocation ? 14 : 10);
	}, [userLocation]);

	const centerOnUserLocation = () => {
		if (userLocation && cameraRef.current) {
			cameraRef.current.setCamera({
				centerCoordinate: userLocation,
				zoomLevel: zoomLevel,
				animationDuration: 1000,
				heading: 0,
			});
		}
	};

	const zoomIn = () => {
		setZoomLevel(zoomLevel + 1);
	};

	const zoomOut = () => {
		setZoomLevel(zoomLevel - 1);
	};

	useEffect(() => {
		const fetchLocations = async () => {
			const data = await searchLocations(query ? (query as string) : '');
			setLocations(data);
		};
		fetchLocations();
	}, [query]);

	useEffect(() => {
		if (mapReady && userLocation && !hasCenteredRef.current) {
			centerOnUserLocation();
			hasCenteredRef.current = true;
		}
	}, [mapReady, userLocation, centerOnUserLocation]);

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
						zoomLevel={zoomLevel}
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

				<View className="absolute flex-col bottom-5 right-5 bg-transparent gap-2">
					<TouchableOpacity
						className="w-10 h-10 rounded-xl justify-center items-center shadow-sm border bg-white"
						onPress={zoomIn}
						activeOpacity={0.5}
					>
						<Plus size={20} color="black" />
					</TouchableOpacity>
					<TouchableOpacity
						className="w-10 h-10 rounded-xl justify-center items-center shadow-sm border bg-white"
						onPress={zoomOut}
						activeOpacity={0.5}
					>
						<Minus size={20} color="black" />
					</TouchableOpacity>

					{userLocation && (
						<TouchableOpacity
							className="w-10 h-10 rounded-xl justify-center items-center shadow-sm border bg-white"
							onPress={centerOnUserLocation}
							activeOpacity={0.5}
						>
							<Locate size={20} color="#ff2056" />
						</TouchableOpacity>
					)}
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	map: {
		flex: 1,
	},
});
