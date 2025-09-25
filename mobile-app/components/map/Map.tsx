import useAuth from '@/hooks/useAuth';
import { Location as AppLocation } from '@/types/Location';
import Mapbox, { Camera, LocationPuck, UserLocation } from '@rnmapbox/maps';
import * as ExpoLocation from 'expo-location';
import { Locate, Minus, Plus } from 'lucide-react-native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, useWindowDimensions, View } from 'react-native';
import MapPoints from './MapPoints';

const MAPBOX_PUBLIC_TOKEN = process.env.EXPO_PUBLIC_MAPBOX_PUBLIC_TOKEN;

Mapbox.setAccessToken(MAPBOX_PUBLIC_TOKEN!);

// Default location (Boston area)
const defaultLocation = {
	latitude: 42.347211182800606,
	longitude: -71.08167484610387,
	// Prudential Center: 42.347211182800606, -71.08167484610387
};

export default function Map({ locations }: { locations: AppLocation[] }) {
	const { user } = useAuth();
	const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
	const [hasLocationPermission, setHasLocationPermission] = useState(false);
	const [mapReady, setMapReady] = useState(false);
	const cameraRef = useRef<Camera>(null);
	const hasCenteredRef = useRef(false);
	const { width, height } = useWindowDimensions();
	const [showNames, setShowNames] = useState(false);
	const lastZoomRef = useRef<number>(10);

	useEffect(() => {
		let isMounted = true;
		(async () => {
			try {
				const current = await ExpoLocation.getForegroundPermissionsAsync();
				if (!current.granted && current.canAskAgain) {
					const requested = await ExpoLocation.requestForegroundPermissionsAsync();
					if (isMounted) setHasLocationPermission(!!requested.granted);
				} else {
					if (isMounted) setHasLocationPermission(!!current.granted);
				}
			} catch {
				if (isMounted) setHasLocationPermission(false);
			}
		})();
		return () => {
			isMounted = false;
		};
	}, []);

	const centerOnUserLocation = useCallback(() => {
		if (userLocation && cameraRef.current) {
			cameraRef.current.setCamera({
				centerCoordinate: userLocation,
				zoomLevel: 14,
				animationDuration: 1000,
				heading: 0,
			});
		}
	}, [userLocation]);

	const zoomIn = () => {
		cameraRef.current?.setCamera({
			zoomLevel: (lastZoomRef.current ?? 10) + 1,
			animationDuration: 300,
		});
	};

	const zoomOut = () => {
		cameraRef.current?.setCamera({
			zoomLevel: (lastZoomRef.current ?? 10) - 1,
			animationDuration: 300,
		});
	};

	useEffect(() => {
		if (mapReady && userLocation && !hasCenteredRef.current) {
			centerOnUserLocation();
			hasCenteredRef.current = true;
		}
	}, [mapReady, userLocation, centerOnUserLocation]);

	return (
		<View className='flex-1 items-center justify-center'>
			<View className='relative h-full w-full'>
				<Mapbox.MapView
					style={[styles.map, { width, height }]}
					styleURL='mapbox://styles/lazydebt/cmdqg5yfw00gp01qp5av9dmwt'
					logoEnabled={false}
					attributionEnabled={false}
					scaleBarEnabled={false}
					compassEnabled={false}
					zoomEnabled={true}
					scrollEnabled={true}
					rotateEnabled={true}
					onDidFinishLoadingMap={() => setMapReady(true)}
					onCameraChanged={(e) => {
						const z = e.properties.zoom ?? lastZoomRef.current;
						lastZoomRef.current = z;
						const shouldShow = z >= 14;
						setShowNames((prev) => (prev !== shouldShow ? shouldShow : prev));
					}}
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
						defaultSettings={{
							centerCoordinate: [defaultLocation.longitude, defaultLocation.latitude],
							zoomLevel: 10,
						}}
						animationMode='flyTo'
						animationDuration={1000}
					/>
					{hasLocationPermission && (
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
					)}
					{userLocation && (
						<LocationPuck
							visible={true}
							pulsing='default'
							puckBearing='heading'
						/>
					)}
					{mapReady && (
						<MapPoints
							locations={locations}
							showNames={showNames}
						/>
					)}
				</Mapbox.MapView>

				<View
					className={`absolute ${user ? 'bottom-5' : 'bottom-14'} right-5 flex-col gap-2 bg-transparent`}
				>
					<TouchableOpacity
						className='h-10 w-10 items-center justify-center rounded-xl border-0 bg-white shadow-sm'
						onPress={zoomIn}
						activeOpacity={0.5}
					>
						<Plus
							size={20}
							color='black'
						/>
					</TouchableOpacity>
					<TouchableOpacity
						className='h-10 w-10 items-center justify-center rounded-xl border-0 bg-white shadow-sm'
						onPress={zoomOut}
						activeOpacity={0.5}
					>
						<Minus
							size={20}
							color='black'
						/>
					</TouchableOpacity>

					{userLocation && (
						<TouchableOpacity
							className='h-10 w-10 items-center justify-center rounded-xl border-0 bg-white shadow-sm'
							onPress={centerOnUserLocation}
							activeOpacity={0.5}
						>
							<Locate
								size={20}
								color='#ff2056'
							/>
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
