import { Stack } from 'expo-router';
import { AuthFormProvider } from '@/context/AuthFormProvider';

export default function RegisterLayout() {
	return (
		<AuthFormProvider>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="email-register" />
				<Stack.Screen name="phone-register" />
			</Stack>
		</AuthFormProvider>
	);
}
