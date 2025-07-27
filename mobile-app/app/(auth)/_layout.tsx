import { Stack } from 'expo-router';

import { View, Text, SafeAreaView } from 'react-native';

export default function AuthLayout() {
	return (
		// <SafeAreaView className="flex-1">
		<Stack screenOptions={{ headerShown: false }}>
			<Stack.Screen name="index" />
			<Stack.Screen name="login" />
			<Stack.Screen name="register" />
			<Stack.Screen name="forgot-password" />
		</Stack>
		// </SafeAreaView>
	);
}
