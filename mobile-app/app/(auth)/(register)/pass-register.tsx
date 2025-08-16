import {
	View,
	Text,
	SafeAreaView,
	Pressable,
	Alert,
	ScrollView,
} from 'react-native';
import { useContext, useState } from 'react';
import { AuthFormContext } from '@/context/AuthFormProvider';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react-native';
import { Button } from '~/components/ui/button';
import { Link, useRouter } from 'expo-router';
import { Input } from '~/components/ui/input';
import { emailRegister } from '@/services/auth';
import { capitalizeFirstLetter, devEnv } from '@/lib/utils';
import { useMutation } from '@tanstack/react-query';

export default function PassRegister() {
	const { formData, updateFormData } = useContext(AuthFormContext);
	const [confirmPassword, setConfirmPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const router = useRouter();

	const { mutate: register, isPending } = useMutation({
		mutationFn: () =>
			emailRegister(formData.name, formData.email, formData.password),
		onSuccess: () => {
			router.replace('/home');
		},
		onError: (error: Error) => {
			if (devEnv()) {
				console.error('Error registering:', error);
			}
			Alert.alert(
				'Registration failed',
				capitalizeFirstLetter(error.message) ||
					'An unexpected error occurred'
			);
		},
	});

	const isFormValid =
		(formData.password || '').trim() !== '' &&
		(confirmPassword || '').trim() !== '' &&
		formData.password === confirmPassword;

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<ScrollView
				contentContainerStyle={{ flexGrow: 1 }}
				keyboardShouldPersistTaps="handled"
				keyboardDismissMode="on-drag"
			>
				<View className="flex flex-col items-start gap-8 mb-5">
					<Link href="/email-register" asChild>
						<Button
							variant="ghost"
							size="icon"
							className="active:bg-transparent"
						>
							<ChevronLeft size={20} color="#ff2056" />
						</Button>
					</Link>
					<View className="flex flex-col">
						<Text className="text-6xl text-[#ff2056] ml-5 font-playfair-semibold">
							Final step!
						</Text>
					</View>
				</View>

				<View className="gap-12 m-4 mb-10">
					<View className="flex flex-col gap-4">
						<Text className="text-lg font-poppins text-gray-500">
							Choose a password.
						</Text>
						<View className="relative">
							<Input
								placeholder="Password"
								value={formData.password}
								onChangeText={(text) =>
									updateFormData('password', text)
								}
								autoComplete="password"
								secureTextEntry={!showPassword}
								className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[70px]"
							/>
							<Pressable
								className="absolute right-6 top-8 bottom-0 justify-center items-center"
								onPress={() => setShowPassword(!showPassword)}
							>
								{showPassword ? (
									<EyeOff size={22} />
								) : (
									<Eye size={22} />
								)}
							</Pressable>
						</View>
						<View className="flex flex-col mt-6">
							<Text className="text-sm font-poppins text-gray-500">
								Password must include the following:
							</Text>
							<Text className="text-sm font-poppins text-gray-500">
								At least 1 uppercase letter
							</Text>
							<Text className="text-sm font-poppins text-gray-500">
								At least 1 lowercase letter
							</Text>
							<Text className="text-sm font-poppins text-gray-500">
								At least 1 number
							</Text>
							<Text className="text-sm font-poppins text-gray-500">
								At least 1 special character
							</Text>
							<Text className="text-sm font-poppins text-gray-500">
								At least 8 characters long
							</Text>
						</View>
					</View>
					<View className="gap-4">
						<Text className="text-lg font-poppins text-gray-500">
							Confirm your password.
						</Text>
						<Input
							placeholder="Confirm Password"
							value={confirmPassword}
							onChangeText={(text) => setConfirmPassword(text)}
							autoCapitalize="none"
							autoComplete="password"
							secureTextEntry={true}
							className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[70px]"
						/>
						<Text className="text-sm font-poppins text-gray-500">
							Must match the password above.
						</Text>
					</View>
				</View>

				<View className="flex flex-col items-center justify-center mt-10">
					<Button
						size="lg"
						className="w-[350px] mb-10 bg-[#ff2056] rounded-lg items-center justify-center"
						onPress={() => register()}
						disabled={!isFormValid || isPending}
					>
						<Text className="text-white font-poppins text-xl">
							{isPending
								? 'CRACKING A NEW EGG...'
								: 'CREATE ACCOUNT'}
						</Text>
					</Button>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
