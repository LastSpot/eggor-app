import { Stack } from 'expo-router';
import React from 'react';
import 'react-native-reanimated';
import '../global.css';
import { PortalHost } from '@rn-primitives/portal';
import { SafeAreaView } from 'react-native';

export default function RootLayout() {
	return (
		<>
			{/* <SafeAreaView className="flex-1 bg-white"> */}
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="(auth)" />
				<Stack.Screen name="(tabs)" />
				<Stack.Screen name="+not-found" />
			</Stack>
			{/* </SafeAreaView> */}
			<PortalHost />
		</>
	);
}
