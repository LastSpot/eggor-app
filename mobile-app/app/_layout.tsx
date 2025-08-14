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
import {
	useQuery,
	useMutation,
	useQueryClient,
	QueryClient,
	QueryClientProvider,
} from '@tanstack/react-query';

const queryClient = new QueryClient();

SplashScreen.preventAutoHideAsync();

SplashScreen.setOptions({
	duration: 2000,
	fade: true,
});

export default function RootLayout() {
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
}
