import { Tabs, Redirect } from 'expo-router';
import React from 'react';
import useAuth from '@/hooks/useAuth';
import { View } from 'react-native';
import {
	Ionicons,
	Octicons,
	MaterialIcons,
	EvilIcons,
} from '@expo/vector-icons';
import Icon from '@/components/TabIcon';

export default function ProtectedAppLayout() {
	const { user, initializing } = useAuth();

	if (initializing) {
		return null; // or a loading spinner
	}

	if (!user) {
		return <Redirect href="/" />;
	}

	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: '#e11d48',
				headerShown: false,
				tabBarStyle: {
					borderTopWidth: 0.2,
					height: 70,
				},
				tabBarLabelStyle: {
					marginTop: 6,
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
							<EvilIcons size={30} name="search" color={color} />
							{focused && (
								<View className="absolute top-1.5 left-2.5 w-3 h-3 bg-[#ff2056] rounded-full" />
							)}
						</View>
					),
				}}
			/>
			{/* <Tabs.Screen
				name="check-in"
				options={{
					title: 'Check in',
					tabBarIcon: () => (
						<View className="w-16 h-16 items-center justify-center bg-[#e11d48] rounded-full absolute -top-8 border-4 border-white">
							<EvilIcons
								size={28}
								name="location"
								color="white"
							/>
						</View>
					),
					href: null,
				}}
			/> */}
			<Tabs.Screen
				name="wallet"
				options={{
					title: 'Wallet',
					tabBarIcon: ({ color }) => (
						<Ionicons
							size={28}
							name="wallet-outline"
							color={color}
						/>
					),
					href: null,
				}}
			/>
			<Tabs.Screen
				name="account"
				options={{
					title: 'Account',
					tabBarIcon: ({ color }) => (
						<Octicons size={28} name="person" color={color} />
					),
				}}
			/>
			{/* For hidden routes in the tab router */}
			<Tabs.Screen
				name="(hidden)/settings"
				options={{
					title: 'Settings',
					href: null,
				}}
			/>
			<Tabs.Screen
				name="(hidden)/notification"
				options={{
					title: 'Notification',
					href: null,
				}}
			/>
			<Tabs.Screen
				name="(hidden)/payouts/index"
				options={{
					title: 'Payouts',
					href: null,
				}}
			/>
			<Tabs.Screen
				name="(hidden)/payouts/[payoutId]"
				options={{
					title: 'Payout Details',
					href: null,
				}}
			/>
			<Tabs.Screen
				name="location/[locationId]"
				options={{
					title: 'Location Details',
					href: null,
				}}
			/>
		</Tabs>
	);
}
