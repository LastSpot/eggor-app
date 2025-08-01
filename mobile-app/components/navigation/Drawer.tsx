import React from 'react';
import { View, SafeAreaView, TouchableOpacity } from 'react-native';
import {
	createDrawerNavigator,
	DrawerContentScrollView,
	DrawerItem,
	DrawerContentComponentProps,
} from '@react-navigation/drawer';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Menu } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import TopTabs from './TopTabs';

const Drawer = createDrawerNavigator();

/* ------------------------------------------------------------------ */
/*  Drawer button shown in the custom header                           */
/* ------------------------------------------------------------------ */
function DrawerButton() {
	const navigation = useNavigation();
	return (
		<TouchableOpacity
			onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
		>
			<Menu size={18} color="black" />
		</TouchableOpacity>
	);
}

/* ------------------------------------------------------------------ */
/*  Header + Top-tabs combined into a single screen component          */
/* ------------------------------------------------------------------ */
function AccountScreen() {
	return (
		<SafeAreaView className="flex flex-1 bg-white">
			{/* Header row */}
			<View className="flex flex-row items-center px-4">
				<Text className="flex-1 text-center font-playfair-semibold text-2xl text-black">
					Account
				</Text>
				<DrawerButton />
			</View>

			{/* Content: top tabs */}
			<TopTabs />
		</SafeAreaView>
	);
}

/* ------------------------------------------------------------------ */
/*  Custom drawer list                                                 */
/* ------------------------------------------------------------------ */
function CustomDrawerContent(props: DrawerContentComponentProps) {
	return (
		<DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
			{/* top-section items */}
			<View>
				<DrawerItem
					label="Open modal (placeholder)"
					onPress={() => {}}
				/>
				<DrawerItem
					label="Link to page (placeholder)"
					onPress={() => {}}
				/>
				<DrawerItem
					label="Go to Settings (placeholder)"
					onPress={() => {}}
				/>
			</View>

			{/* bottom-section items */}
			<View style={{ marginTop: 'auto' }}>
				<DrawerItem label="Privacy" onPress={() => {}} />
				<DrawerItem label="Terms" onPress={() => {}} />
				<DrawerItem label="Logout" onPress={() => {}} />
			</View>
		</DrawerContentScrollView>
	);
}

/* ------------------------------------------------------------------ */
/*  Drawer navigator exporting                                         */
/* ------------------------------------------------------------------ */
export default function AccountDrawer() {
	return (
		<Drawer.Navigator
			screenOptions={{ headerShown: false, drawerPosition: 'right' }}
			drawerContent={(p) => <CustomDrawerContent {...p} />}
		>
			<Drawer.Screen name="Account" component={AccountScreen} />
		</Drawer.Navigator>
	);
}
