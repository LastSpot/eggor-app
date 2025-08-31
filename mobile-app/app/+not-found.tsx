import { Link } from 'expo-router';
import React from 'react';
import { SafeAreaView, Text, View } from 'react-native';
import { Button } from '~/components/ui/button';

export default function NotFoundScreen() {
	return (
		<SafeAreaView className='flex-1 bg-white'>
			<View className='flex-1 items-center justify-center gap-y-4 p-8'>
				<Text className='animate-bounce text-9xl font-bold text-[#ff2056]'>404</Text>
				<View className='items-center'>
					<Text className='text-3xl font-bold tracking-tighter'>
						Oops! Page not found.
					</Text>
					<Text className='mt-2 text-center text-base text-gray-500'>
						The page you are looking for does not exist or has been moved.
					</Text>
				</View>
				<Link
					href='/'
					asChild
				>
					<Button className='mt-4 rounded-full bg-[#ff2056] py-3'>
						<Text
							className='text-center text-xl font-semibold text-white'
							style={{ lineHeight: 18 }}
						>
							Go to Homepage
						</Text>
					</Button>
				</Link>
			</View>
		</SafeAreaView>
	);
}
