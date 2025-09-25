import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import useAuth from '@/hooks/useAuth';
import { Link, Redirect } from 'expo-router';
import { ImageBackground, SafeAreaView, View } from 'react-native';

const BackgroundImage = require('@/assets/img/fine-dining.jpeg');

export default function WelcomeScreen() {
	const { user, initializing } = useAuth();

	if (initializing) {
		return null; // or a loading spinner
	}

	if (user) {
		return <Redirect href='/(tabs)/home' />;
	}

	return (
		<ImageBackground
			source={BackgroundImage}
			className='flex-1'
			resizeMode='cover'
		>
			<SafeAreaView className='flex flex-1 flex-col items-center justify-between font-poppins text-white'>
				<View className='mt-20 flex flex-col items-center justify-center'>
					<Text className='mb-5 text-7xl font-bold text-white'>EGGOR</Text>
					<Text className='text-xl font-bold text-white'>WHERE GREAT DINING,</Text>
					<Text className='text-xl font-bold text-white'>MEETS GREAT REWARDS</Text>
				</View>
				<View className='flex flex-col items-center justify-center'>
					<Link
						href='/preview'
						asChild
					>
						<Button className='native:!h-auto mb-10 !h-auto w-[300px] items-center justify-center bg-[#ff0256] px-5 py-3 active:bg-none'>
							<Text
								className='text-center text-white'
								style={{ lineHeight: 16 }}
							>
								Preview
							</Text>
						</Button>
					</Link>
					<Link
						href='/email-register'
						asChild
					>
						<Button className='native:!h-auto mb-10 !h-auto w-[300px] items-center justify-center bg-white px-5 py-3 active:bg-none'>
							<Text
								className='text-center text-black'
								style={{ lineHeight: 16 }}
							>
								Get Started
							</Text>
						</Button>
					</Link>
				</View>
			</SafeAreaView>
		</ImageBackground>
	);
}
