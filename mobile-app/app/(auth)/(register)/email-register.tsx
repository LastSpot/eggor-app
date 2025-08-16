import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { useContext } from 'react';
import { AuthFormContext } from '@/context/AuthFormProvider';
import { ChevronLeft } from 'lucide-react-native';
import { Button } from '~/components/ui/button';
import { Link } from 'expo-router';
import { Input } from '~/components/ui/input';
import { isValidEmail } from '@/lib/utils';

export default function EmailRegister() {
	const { formData, updateFormData } = useContext(AuthFormContext);

	const isFormValid =
		(formData.name || '').trim() !== '' &&
		(formData.email || '').trim() !== '' &&
		isValidEmail(formData.email);

	return (
		<SafeAreaView className="flex flex-col flex-1 bg-white">
			<ScrollView
				contentContainerStyle={{ flexGrow: 1 }}
				keyboardShouldPersistTaps="handled"
				keyboardDismissMode="on-drag"
			>
				<View className="flex flex-col items-start gap-8 mb-5">
					<Button
						variant="ghost"
						size="icon"
						className="active:bg-transparent"
					>
						<Link href="/">
							<ChevronLeft size={20} color="#ff2056" />
						</Link>
					</Button>
					<View className="flex flex-col">
						<Text className="text-6xl text-[#ff2056] ml-5 font-playfair-semibold">
							Let&apos;s get started!
						</Text>
					</View>
				</View>

				<View className="gap-12 m-4 mb-10">
					<View className="gap-4">
						<Text className="text-lg font-poppins text-gray-500">
							What&apos;s your name?
						</Text>
						<Input
							placeholder="Name"
							value={formData.name}
							onChangeText={(text) =>
								updateFormData('name', text)
							}
							autoCapitalize="none"
							autoComplete="name"
							keyboardType="default"
							className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[70px]"
						/>
					</View>
					<View className="gap-4">
						<Text className="text-lg font-poppins text-gray-500">
							Your email please.
						</Text>
						<Input
							placeholder="Email"
							value={formData.email}
							onChangeText={(text) =>
								updateFormData('email', text)
							}
							autoCapitalize="none"
							autoComplete="email"
							keyboardType="email-address"
							className="bg-white border-0 shadow-sm rounded-md text-black p-6 min-h-[70px]"
						/>
					</View>
				</View>

				<View className="flex flex-col items-center justify-center mt-10">
					<Link href="/pass-register" asChild>
						<Button
							size="lg"
							className="w-[350px] mb-10 bg-[#ff2056] rounded-lg items-center justify-center"
							disabled={!isFormValid}
						>
							<Text className="text-white font-poppins text-xl">
								NEXT
							</Text>
						</Button>
					</Link>

					<View className="flex-row items-center justify-center gap-1">
						<Text className="text-gray-500">
							Already have an account?{' '}
						</Text>
						<Link href="/login" asChild>
							<Text className="text-lg font-playfair-semibold text-gray-800">
								Log in
							</Text>
						</Link>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
