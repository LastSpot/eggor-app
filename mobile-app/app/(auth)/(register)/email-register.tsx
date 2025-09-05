import { AuthFormContext } from '@/context/AuthFormProvider';
import { isValidEmail } from '@/lib/utils';
import { Link } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useContext } from 'react';
import { SafeAreaView, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';

export default function EmailRegister() {
	const { formData, updateFormData } = useContext(AuthFormContext);

	const isFormValid =
		(formData.name || '').trim() !== '' &&
		(formData.email || '').trim() !== '' &&
		isValidEmail(formData.email);

	return (
		<SafeAreaView className='flex flex-1 flex-col bg-white'>
			<ScrollView
				contentContainerStyle={{ flexGrow: 1 }}
				keyboardShouldPersistTaps='handled'
				keyboardDismissMode='on-drag'
			>
				<View className='mb-5 flex flex-col items-start gap-8'>
					<Button
						variant='ghost'
						size='icon'
						className='active:bg-transparent'
					>
						<Link href='/'>
							<ChevronLeft
								size={20}
								color='#ff2056'
							/>
						</Link>
					</Button>
					<View className='flex flex-col'>
						<Text className='ml-5 font-playfair-semibold text-6xl text-[#ff2056]'>
							Let&apos;s get started!
						</Text>
					</View>
				</View>

				<View className='m-4 mb-10 gap-12'>
					<View className='gap-4'>
						<Text className='font-poppins text-lg text-gray-500'>
							What&apos;s your name?
						</Text>
						<Input
							placeholder='Name'
							value={formData.name}
							onChangeText={(text) => updateFormData('name', text)}
							autoCapitalize='none'
							autoComplete='name'
							keyboardType='default'
							className='min-h-[50px] rounded-md border-0 bg-white px-5 text-black shadow-sm'
						/>
					</View>
					<View className='gap-4'>
						<Text className='font-poppins text-lg text-gray-500'>
							Your email please.
						</Text>
						<Input
							placeholder='Email'
							value={formData.email}
							onChangeText={(text) => updateFormData('email', text)}
							autoCapitalize='none'
							autoComplete='email'
							keyboardType='email-address'
							className='min-h-[50px] rounded-md border-0 bg-white px-5 text-black shadow-sm'
						/>
					</View>
				</View>

				<View className='mt-10 flex flex-col items-center justify-center'>
					<Link
						href='/pass-register'
						asChild
					>
						<Button
							size='lg'
							className='mb-10 w-[350px] items-center justify-center rounded-lg bg-[#ff2056]'
							disabled={!isFormValid}
						>
							<Text className='font-poppins text-xl text-white'>NEXT</Text>
						</Button>
					</Link>

					<View className='flex-row items-center justify-center gap-1'>
						<Text className='text-gray-500'>Already have an account? </Text>
						<Link
							href='/login'
							asChild
						>
							<TouchableOpacity>
								<Text className='font-playfair-semibold text-lg text-gray-800'>
									Log in
								</Text>
							</TouchableOpacity>
						</Link>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
