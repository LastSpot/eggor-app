import { View, Text } from 'react-native';
import { useContext } from 'react';
import { AuthFormContext } from '@/context/AuthFormProvider';

export default function EmailRegister() {
	const { formData, updateFormData } = useContext(AuthFormContext);

	return (
		<View className="flex flex-col flex-1 bg-white p-2 gap-8 items-center justify-center">
			<Text>Email Register</Text>
		</View>
	);
}
