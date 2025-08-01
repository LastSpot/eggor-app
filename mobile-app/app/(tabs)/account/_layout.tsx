import React from 'react';
import { View, SafeAreaView, TouchableOpacity } from 'react-native';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Menu } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import TopTabs from '@/components/navigation/TopTabs';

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
		<SafeAreaView className="flex flex-1 bg-white z-20">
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

export default function AccountLayout() {
	return <AccountScreen />;
}
