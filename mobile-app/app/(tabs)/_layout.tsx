import Icon from '@/components/TabIcon';
import useAuth from '@/hooks/useAuth';
import { useLocation } from '@/hooks/useLocation';
import { EvilIcons, Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { Redirect, Tabs } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Alert, AppState, Linking, View } from 'react-native';

function TabsLayout() {
	const { checkPermissions, requestPermissions } = useLocation();
	const appState = useRef(AppState.currentState);

	useEffect(() => {
		const subscription = AppState.addEventListener('change', async (nextAppState) => {
			if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
				const status = await checkPermissions();
				if (status === Location.PermissionStatus.UNDETERMINED) {
					await requestPermissions();
				} else if (status === Location.PermissionStatus.DENIED) {
					Alert.alert(
						'Location Permission Recommended',
						'Please enable location services in your settings to best use Eggor.',
						[
							{
								text: 'Cancel',
								style: 'cancel',
							},
							{
								text: 'Open Settings',
								onPress: () => Linking.openSettings(),
							},
						],
					);
				}
			}

			appState.current = nextAppState;
		});

		return () => {
			subscription.remove();
		};
	}, [checkPermissions, requestPermissions]);
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: '#e11d48',
				headerShown: false,
				tabBarStyle: {
					borderTopWidth: 0.2,
					height: 70,
					marginBottom: 4,
				},
				tabBarLabelStyle: {
					marginTop: 2,
					fontSize: 8,
					fontFamily: 'poppins-medium',
				},
			}}
		>
			<Tabs.Screen
				name="home"
				options={{
					title: 'HOME',
					tabBarIcon: ({ color }) => <Icon color={color} />,
				}}
			/>
			<Tabs.Screen
				name="search"
				options={{
					title: 'SEARCH',
					tabBarIcon: ({ color, focused }) => (
						<View className="relative">
							<EvilIcons
								size={30}
								name="search"
								color={color}
							/>
							{focused && (
								<View className="absolute left-2.5 top-1.5 h-3 w-3 rounded-full bg-[#ff2056]" />
							)}
						</View>
					),
				}}
			/>
			<Tabs.Screen
				name="wallet"
				options={{
					title: 'WALLET',
					tabBarIcon: ({ color }) => (
						<Ionicons
							size={28}
							name="wallet-outline"
							color={color}
						/>
					),
				}}
			/>
			<Tabs.Screen
				name="account"
				options={{
					title: 'Account',
					tabBarIcon: ({ color }) => (
						<Ionicons
							name="person-outline"
							size={24}
							color={color}
						/>
					),
				}}
			/>
			{/* For hidden routes in the tab router */}
			{/* <Tabs.Screen
				name="(hidden)/settings"
				options={{
					title: 'Settings',
					href: null,
				}}
			/> */}
		</Tabs>
	);
}

export default function ProtectedAppLayout() {
	const { user, initializing } = useAuth();

	if (initializing) {
		return null; // or a loading spinner
	}

	if (!user) {
		// Ensure we do not render the Drawer/Tabs when unauthenticated
		return <Redirect href="/" />;
	}

	return <TabsLayout />;
}
