import { AuthFormContext } from '@/context/AuthFormProvider';
import { capitalizeFirstLetter, devEnv } from '@/lib/utils';
import { emailRegister } from '@/services/auth';
import { useMutation } from '@tanstack/react-query';
import { Link, useRouter } from 'expo-router';
import { ChevronLeft, Eye, EyeOff } from 'lucide-react-native';
import { useContext, useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';

export default function PassRegister() {
	const { formData, updateFormData } = useContext(AuthFormContext);
	const [confirmPassword, setConfirmPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const router = useRouter();

	const { mutate: register, isPending } = useMutation({
		mutationFn: () => emailRegister(formData.name, formData.email, formData.password),
		onSuccess: () => {
			router.replace('/home');
		},
		onError: (error: Error) => {
			if (devEnv()) {
				console.error('Error registering:', error);
			}
			Alert.alert(
				'Registration failed',
				capitalizeFirstLetter(error.message) || 'An unexpected error occurred',
			);
		},
	});

	const isFormValid =
		(formData.password || '').trim() !== '' &&
		(confirmPassword || '').trim() !== '' &&
		formData.password === confirmPassword;

	return (
		<SafeAreaView className="flex flex-1 flex-col bg-white">
			<ScrollView
				contentContainerStyle={{ flexGrow: 1 }}
				keyboardShouldPersistTaps="handled"
				keyboardDismissMode="on-drag"
			>
				<View className="mb-5 flex flex-col items-start gap-8">
					<Link
						href="/email-register"
						asChild
					>
						<Button
							variant="ghost"
							size="icon"
							className="active:bg-transparent"
						>
							<ChevronLeft
								size={20}
								color="#ff2056"
							/>
						</Button>
					</Link>
					<View className="flex flex-col">
						<Text className="ml-5 font-playfair-semibold text-6xl text-[#ff2056]">
							Final step!
						</Text>
					</View>
				</View>

				<View className="m-4 mb-10 gap-12">
					<View className="flex flex-col gap-4">
						<Text className="font-poppins text-lg text-gray-500">
							Choose a password.
						</Text>
						<View className="relative">
							<Input
								placeholder="Password"
								value={formData.password}
								onChangeText={(text) => updateFormData('password', text)}
								autoComplete="password"
								secureTextEntry={!showPassword}
								className="min-h-[70px] rounded-md border-0 bg-white p-6 text-black shadow-sm"
							/>
							<Pressable
								className="absolute bottom-0 right-6 top-8 items-center justify-center"
								onPress={() => setShowPassword(!showPassword)}
							>
								{showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
							</Pressable>
						</View>
						<View className="mt-6 flex flex-col">
							<Text className="font-poppins text-sm text-gray-500">
								Password must include the following:
							</Text>
							<Text className="font-poppins text-sm text-gray-500">
								At least 1 uppercase letter
							</Text>
							<Text className="font-poppins text-sm text-gray-500">
								At least 1 lowercase letter
							</Text>
							<Text className="font-poppins text-sm text-gray-500">
								At least 1 number
							</Text>
							<Text className="font-poppins text-sm text-gray-500">
								At least 1 special character
							</Text>
							<Text className="font-poppins text-sm text-gray-500">
								At least 8 characters long
							</Text>
						</View>
					</View>
					<View className="gap-4">
						<Text className="font-poppins text-lg text-gray-500">
							Confirm your password.
						</Text>
						<Input
							placeholder="Confirm Password"
							value={confirmPassword}
							onChangeText={(text) => setConfirmPassword(text)}
							autoCapitalize="none"
							autoComplete="password"
							secureTextEntry={true}
							className="min-h-[70px] rounded-md border-0 bg-white p-6 text-black shadow-sm"
						/>
						<Text className="font-poppins text-sm text-gray-500">
							Must match the password above.
						</Text>
					</View>
				</View>

				<View className="mt-10 flex flex-col items-center justify-center">
					<Button
						size="lg"
						className="mb-10 w-[350px] items-center justify-center rounded-lg bg-[#ff2056]"
						onPress={() => register()}
						disabled={!isFormValid || isPending}
					>
						<Text className="font-poppins text-xl text-white">
							{isPending ? 'CRACKING A NEW EGG...' : 'CREATE ACCOUNT'}
						</Text>
					</Button>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
