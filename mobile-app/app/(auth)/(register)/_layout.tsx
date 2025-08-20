import { AuthFormProvider } from '@/context/AuthFormProvider';
import { Stack } from 'expo-router';

export default function RegisterLayout() {
	return (
		<AuthFormProvider>
			<Stack screenOptions={{ headerShown: false }}>
				<Stack.Screen name="email-register" />
				<Stack.Screen name="pass-register" />
			</Stack>
		</AuthFormProvider>
	);
}
