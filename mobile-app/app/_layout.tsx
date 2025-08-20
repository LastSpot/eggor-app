import AppDrawerContent from '@/components/navigation/AppDrawerContent';
import useAuth from '@/hooks/useAuth';
import { Playfair_400Regular, Playfair_600SemiBold } from '@expo-google-fonts/playfair';
import { Poppins_400Regular, Poppins_500Medium } from '@expo-google-fonts/poppins';
import { PortalHost } from '@rn-primitives/portal';
import { QueryClient, QueryClientProvider, focusManager } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import 'react-native-reanimated';
import '../global.css';

SplashScreen.preventAutoHideAsync();

SplashScreen.setOptions({
	duration: 2000,
	fade: true,
});

function AppRoot() {
	const { initializing } = useAuth();

	if (initializing) {
		return null;
	}

	return (
		<Drawer
			screenOptions={{
				headerShown: false,
				drawerType: 'front',
				drawerPosition: 'right',
				swipeEnabled: false,
			}}
			drawerContent={(props) => <AppDrawerContent {...props} />}
		/>
	);
}

export default function RootLayout() {
	const [queryClient] = useState(() => new QueryClient());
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

	useEffect(() => {
		// Bridge React Native AppState to React Query focus manager
		focusManager.setFocused(AppState.currentState === 'active');
		const subscription = AppState.addEventListener('change', (status) => {
			focusManager.setFocused(status === 'active');
		});
		return () => subscription.remove();
	}, []);

	if (!loaded && !error) {
		return null;
	}

	return (
		<QueryClientProvider client={queryClient}>
			<AppRoot />
			<PortalHost />
		</QueryClientProvider>
	);
}
