import 'dotenv/config';
import { ConfigContext, ExpoConfig } from 'expo/config';

const defineConfig = (_: ConfigContext): ExpoConfig => ({
	name: 'Eggor',
	slug: 'eggor',
	version: '1.0.1',
	orientation: 'portrait',
	icon: './assets/img/EGGOR-ICON-BG-TRANSPARENT.png',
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
			ITSAppUsesNonExemptEncryption: false,
			LSApplicationQueriesSchemes: [
				'googlechrome',
				'googlechromes',
				'firefox',
				'microsoft-edge',
				'microsoft-edge-https',
				'microsoft-edge-http',
				'brave',
				'ddgQuickLink',
				'ddgLaunch',
			],
		},
		associatedDomains: ['applinks:web.eggor.app', 'applinks:www.web.eggor.app'],
	},
	android: {
		versionCode: 1,
		permissions: [
			'android.permission.ACCESS_FINE_LOCATION',
			'android.permission.ACCESS_COARSE_LOCATION',
			'android.permission.FOREGROUND_SERVICE',
		],
		adaptiveIcon: {
			foregroundImage: './assets/img/EGGOR-ICON-BG-TRANSPARENT.png',
			backgroundColor: '#ffffff',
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
			'expo-location',
			{
				locationAlwaysAndWhenInUsePermission: 'Allow $(PRODUCT_NAME) to use your location.',
				locationWhenInUsePermission: 'Allow $(PRODUCT_NAME) to use your location.',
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
				RNMapboxMapsDownloadToken: process.env.MAPBOX_SECRET_TOKEN,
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
	},
});

export default defineConfig;
