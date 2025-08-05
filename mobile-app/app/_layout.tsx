import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import 'react-native-reanimated';
import '../global.css';
import { PortalHost } from '@rn-primitives/portal';
import {
	Poppins_400Regular,
	Poppins_500Medium,
} from '@expo-google-fonts/poppins';
import {
	Playfair_400Regular,
	Playfair_600SemiBold,
} from '@expo-google-fonts/playfair';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import useAuth from '@/hooks/useAuth';
import * as Sentry from '@sentry/react-native';
import {
	useQuery,
	useMutation,
	useQueryClient,
	QueryClient,
	QueryClientProvider,
} from '@tanstack/react-query';

const queryClient = new QueryClient();

Sentry.init({
	dsn: 'https://c2fa5b718b09f0caab1fe99b1f20b556@o4509786810744832.ingest.us.sentry.io/4509786863042560',

	// Adds more context data to events (IP address, cookies, user, etc.)
	// For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
	sendDefaultPii: true,

	// Configure Session Replay
	replaysSessionSampleRate: 0.1,
	replaysOnErrorSampleRate: 1,
	integrations: [
		Sentry.mobileReplayIntegration(),
		Sentry.feedbackIntegration(),
	],

	// uncomment the line below to enable Spotlight (https://spotlightjs.com)
	// spotlight: __DEV__,
});

SplashScreen.preventAutoHideAsync();

SplashScreen.setOptions({
	duration: 2000,
	fade: true,
});

export default Sentry.wrap(function RootLayout() {
	const { initializing } = useAuth();
	const [loaded, error] = useFonts({
		Poppins_400Regular,
		Poppins_500Medium,
		Playfair_400Regular,
		Playfair_600SemiBold,
	});

	useEffect(() => {
		if (loaded || error) {
			SplashScreen.hideAsync();
		}
	}, [loaded, error]);

	if (!loaded || error || initializing) {
		return null;
	}

	return (
		<QueryClientProvider client={queryClient}>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(auth)" />
				<Stack.Screen name="(tabs)" />
				<Stack.Screen name="(pages)" />
				<Stack.Screen name="+not-found" />
			</Stack>
			<PortalHost />
		</QueryClientProvider>
	);
});
