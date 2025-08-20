import TopTabs from '@/components/navigation/TopTabs';
import { Text } from '@/components/ui/text';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { Menu } from 'lucide-react-native';
import React from 'react';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

/* ------------------------------------------------------------------ */
/*  Drawer button shown in the custom header                           */
/* ------------------------------------------------------------------ */
function DrawerButton() {
	const navigation = useNavigation();
	return (
		<TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
			<Menu
				size={18}
				color="black"
			/>
		</TouchableOpacity>
	);
}

/* ------------------------------------------------------------------ */
/*  Header + Top-tabs combined into a single screen component          */
/* ------------------------------------------------------------------ */
function AccountScreen() {
	return (
		<SafeAreaView className="z-20 flex flex-1 bg-white">
			{/* Header row */}
			<View className="mb-4 flex flex-row items-center justify-center px-4">
				<Text className="text-center font-playfair-semibold text-2xl text-[#ff0256]">
					Account
				</Text>
				<View className="absolute right-6">
					<DrawerButton />
				</View>
			</View>

			{/* Content: top tabs */}
			<TopTabs />
		</SafeAreaView>
	);
}

export default function AccountLayout() {
	return <AccountScreen />;
}
