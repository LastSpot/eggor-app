import { Tabs, Redirect, useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import useAuth from '@/hooks/useAuth';
import { View, Pressable, AppState, Linking, Alert } from 'react-native';
import { Ionicons, EvilIcons } from '@expo/vector-icons';
import Icon from '@/components/TabIcon';
import {
	createDrawerNavigator,
	DrawerContentScrollView,
	DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { Text } from '@/components/ui/text';
import { capitalizeFirstLetter } from '@/lib/utils';
import * as WebBrowser from 'expo-web-browser';
import { Separator } from '@/components/ui/separator';
import { signOut } from '@/services/auth';
import { useLocation } from '@/hooks/useLocation';
import * as Location from 'expo-location';
import { useMutation } from '@tanstack/react-query';

const Drawer = createDrawerNavigator();

/* ------------------------------------------------------------------ */
/*  Custom drawer list                                                 */
/* ------------------------------------------------------------------ */
function CustomDrawerContent(props: DrawerContentComponentProps) {
	const { user } = useAuth();
	const router = useRouter();

	const { mutate: signOutMutation } = useMutation({
		mutationFn: signOut,
		onSuccess: () => {
			router.push('/');
		},
	});

	return (
		<DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
			{/* top-section items */}
			<View className="flex flex-col flex-1 justify-between">
				<View className="flex flex-col">
					{/* user name and balance */}
					<View className="flex flex-row gap-4 items-center mb-4 mx-2">
						{/* <View className="bg-[#ff0256] border-0 rounded-full p-4">
						<Text className="text-white text-lg">$10</Text>
					</View> */}
						<Text className="text-black text-3xl font-playfair-semibold">
							Hey,{' '}
							{user?.user_metadata?.display_name
								? capitalizeFirstLetter(
										user.user_metadata.display_name
								  )
								: ''}
						</Text>
					</View>
					<Separator className="my-2 bg-gray-300" />
					<View className="flex flex-col">
						<Pressable
							onPress={() =>
								router.push('/(pages)/manage-account')
							}
							className="py-3 px-4"
						>
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Manage Account
								</Text>
							)}
						</Pressable>
						{/* TODO: implement notifications */}
						{/* <Pressable onPress={() => {}} className="py-3 px-4">
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Notifications
								</Text>
							)}
						</Pressable> */}
						{/* TODO: implement FAQs */}
						{/* <Pressable onPress={() => {}} className="py-3 px-4">
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									FAQs
								</Text>
							)}
						</Pressable> */}
						<Pressable
							onPress={() =>
								WebBrowser.openBrowserAsync(
									'https://eggor.framer.website/contact'
								)
							}
							className="py-3 px-4"
						>
							{({ pressed }) => (
								<Text
									className={`font-playfair-semibold text-2xl ${
										pressed ? 'text-gray-600' : 'text-black'
									}`}
								>
									Contact Us
								</Text>
							)}
						</Pressable>
					</View>
				</View>
				{/* Bottom section */}
				<View className="flex flex-col justify-end">
					{/* Log out button */}
					<Pressable
						onPress={() => signOutMutation()}
						className="py-3 px-4"
					>
						{({ pressed }) => (
							<Text
								className={`font-playfair-semibold text-2xl ${
									pressed ? 'text-gray-600' : 'text-black'
								}`}
							>
								Log Out
							</Text>
						)}
					</Pressable>
					{/* Bottom section items */}
					<View className="flex flex-col gap-2 mt-4">
						<View className="flex flex-row gap-4 items-center mx-4">
							<Pressable
								onPress={() =>
									WebBrowser.openBrowserAsync(
										'https://web.eggor.app/terms'
									)
								}
							>
								<Text className="text-black text-sm">
									TERMS
								</Text>
							</Pressable>
							<Text className="text-black text-sm">|</Text>
							<Pressable
								onPress={() =>
									WebBrowser.openBrowserAsync(
										'https://web.eggor.app/privacy'
									)
								}
							>
								<Text className="text-black text-sm">
									PRIVACY
								</Text>
							</Pressable>
						</View>
						<View className="flex flex-row gap-4 items-center mx-4">
							<Text className="text-black text-sm">
								Version 1.0.1
							</Text>
						</View>
					</View>
				</View>
			</View>
		</DrawerContentScrollView>
	);
}

function TabsLayout() {
	const { checkPermissions, requestPermissions } = useLocation();
	const appState = useRef(AppState.currentState);

	useEffect(() => {
		const subscription = AppState.addEventListener(
			'change',
			async (nextAppState) => {
				if (
					appState.current.match(/inactive|background/) &&
					nextAppState === 'active'
				) {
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
							]
						);
					}
				}

				appState.current = nextAppState;
			}
		);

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
							<EvilIcons size={30} name="search" color={color} />
							{focused && (
								<View className="absolute top-1.5 left-2.5 w-3 h-3 bg-[#ff2056] rounded-full" />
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
		return <Redirect href="/" />;
	}

	return (
		<Drawer.Navigator
			drawerContent={(props) => <CustomDrawerContent {...props} />}
			screenOptions={{
				headerShown: false,
				drawerPosition: 'right',
				drawerType: 'front',
			}}
		>
			<Drawer.Screen name="Tabs" component={TabsLayout} />
		</Drawer.Navigator>
	);
}
