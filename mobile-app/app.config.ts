import { ExpoConfig, ConfigContext } from 'expo/config';

const defineConfig = (_: ConfigContext): ExpoConfig => ({
	name: 'Eggor',
	slug: 'eggor',
	version: '1.0.1',
	orientation: 'portrait',
	icon: './assets/img/EGGOR-FULL-LOGO-BG-TRANSPARENT.png',
	scheme: 'eggor',
	userInterfaceStyle: 'automatic',
	newArchEnabled: true,
	splash: {
		image: './assets/img/EGGOR-ICON-BG-TRANSPARENT.png',
		imageWidth: 200,
		resizeMode: 'contain',
		backgroundColor: '#ffffff',
	},
	ios: {
		supportsTablet: true,
		bundleIdentifier: 'app.hongtdholding.eggor',
		infoPlist: {
			NSLocationWhenInUseUsageDescription:
				'We need your location to show you on the map and find nearby places.',
		},
	},
	android: {
		versionCode: 1,
		permissions: [
			'android.permission.ACCESS_FINE_LOCATION',
			'android.permission.ACCESS_COARSE_LOCATION',
			'android.permission.FOREGROUND_SERVICE',
		],
		adaptiveIcon: {
			foregroundImage: './assets/img/EGGOR-FULL-LOGO-BG-TRANSPARENT.png',
			backgroundColor: '#fef2f2',
		},
		edgeToEdgeEnabled: true,
		package: 'app.hongtdholding.eggor',
	},
	web: {
		bundler: 'metro',
		output: 'static',
		favicon: './assets/images/favicon.png',
	},
	plugins: [
		'expo-router',
		[
			'expo-splash-screen',
			{
				image: './assets/img/EGGOR-ICON-BG-TRANSPARENT.png',
				imageWidth: 200,
				resizeMode: 'contain',
				backgroundColor: '#ff4d88',
			},
		],
		[
			'expo-location',
			{
				locationAlwaysAndWhenInUsePermission:
					'Allow $(PRODUCT_NAME) to use your location.',
				locationWhenInUsePermission:
					'Allow $(PRODUCT_NAME) to use your location.',
			},
		],
		[
			'expo-font',
			{
				fonts: [
					'./assets/fonts/SpaceMono-Regular.ttf',
					'./assets/fonts/Fredoka-VariableFont_wdth,wght.ttf',
					'./assets/fonts/Playfair-VariableFont_opsz,wdth,wght.ttf',
					'./assets/fonts/Poppins-Regular.ttf',
				],
				ios: {
					fonts: [
						'./assets/fonts/SpaceMono-Regular.ttf',
						'./assets/fonts/Fredoka-VariableFont_wdth,wght.ttf',
					],
				},
			},
		],
		[
			'@rnmapbox/maps',
			{
				RNMapboxMapsVersion: '11.13.4',
				RNMapboxMapsDownloadToken:
					'sk.eyJ1IjoibGF6eWRlYnQiLCJhIjoiY21kcmp2Y2I5MGk3aTJqb2N4a3A0azBiYyJ9.z0Seo1cQcY10t9anJBIAUA',
			},
		],
	],
	experiments: {
		typedRoutes: true,
	},
	extra: {
		router: {},
		eas: {
			projectId: '9b8e4f61-d980-4ed0-b062-9c27bf9755d8',
		},
		EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
		EXPO_PUBLIC_SUPABASE_KEY: process.env.EXPO_PUBLIC_SUPABASE_KEY,
		EXPO_PUBLIC_MAPBOX_PUBLIC_TOKEN:
			process.env.EXPO_PUBLIC_MAPBOX_PUBLIC_TOKEN,
	},
});

export default defineConfig;
