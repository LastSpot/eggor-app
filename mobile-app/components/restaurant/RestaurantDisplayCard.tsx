import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { capitalizeFirstLetter } from '@/lib/utils';
import { Location } from '@/types/Location';
import { Image } from 'expo-image';
import { View } from 'react-native';
import Loading from '../Loading';

const eggor_icon = require('@/assets/img/EGGOR-ICON-BG-TRANSPARENT.png');

export default function RestaurantDisplayCard({
	location,
	isCheckedIn,
	handleCheckIn,
	isLoading,
	displayImage,
	cashback_rate,
}: {
	location: Location;
	isCheckedIn: boolean;
	handleCheckIn: () => void;
	isLoading: boolean;
	displayImage: string;
	cashback_rate: number;
}) {
	return (
		<View
			className='mb-4 flex w-full flex-col rounded-2xl border-0 bg-white shadow-lg'
			style={{
				shadowOffset: {
					width: 0,
					height: 2,
				},
				shadowOpacity: 1,
				shadowRadius: 6,
				elevation: 0,
				backgroundColor: 'white',
			}}
		>
			{/* Image with Rewards Badge */}
			<View className='relative overflow-hidden rounded-t-2xl'>
				<Image
					source={displayImage}
					className='h-48 w-full'
					placeholder={eggor_icon}
					placeholderContentFit='contain'
					contentFit='cover'
					style={{
						width: '100%',
						height: 192,
					}}
				/>
				{/* Rewards Badge */}
				<View
					className='absolute right-3 top-3 h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#ff2056]'
					style={{
						backgroundColor: '#ff2056',
						width: 56,
						height: 56,
						borderRadius: 28,
					}}
				>
					<Text
						className='text-lg font-bold text-white'
						numberOfLines={1}
						adjustsFontSizeToFit
					>
						{cashback_rate}%
					</Text>
					<Text
						className='text-[8px] font-medium text-white'
						numberOfLines={1}
						adjustsFontSizeToFit
					>
						REWARDS
					</Text>
				</View>
			</View>

			{/* Content */}
			<View className='flex flex-row items-center justify-between p-4'>
				<View className='flex flex-1 flex-col justify-center gap-2'>
					{/* Restaurant Name and Logo */}
					<View className='flex min-w-0 flex-row items-center gap-2'>
						<Image
							source={{ uri: location.logo_url }}
							className='h-8 w-8 rounded-2xl'
							placeholder={eggor_icon}
							placeholderContentFit='contain'
							contentFit='cover'
							cachePolicy='memory-disk'
							style={{
								width: 32,
								height: 32,
								borderRadius: 8,
							}}
						/>
						<Text
							className='flex-1 font-playfair-semibold text-lg text-black'
							numberOfLines={1}
							ellipsizeMode='tail'
						>
							{location.name}
						</Text>
					</View>

					{/* Price & Cuisine Type */}
					<Text className='mb-2 font-poppins-medium text-sm text-gray-500'>
						{/* $$$ |{' '} */}
						{capitalizeFirstLetter(location.tags.join(', '))}
					</Text>

					{/* Reviews (placeholder data since not in DB) */}
					{/* <View className="flex-row items-center mb-4">
					<Text className="text-gray-500 mr-3">496 Reviews</Text>
					<View className="flex-row items-center bg-white rounded-lg px-2 py-1 border border-gray-200">
						<Text className="text-red-500 mr-1">G</Text>
						<Text className="font-bold">4.4</Text>
					</View>
				</View> */}
				</View>

				{/* Activate Button */}
				<Button
					className='rounded-full bg-[#ff2056] py-3'
					onPress={handleCheckIn}
					disabled={isLoading || isCheckedIn || !cashback_rate}
				>
					<Text
						className='text-center font-semibold text-white'
						style={{ lineHeight: 16 }}
					>
						{isLoading ? (
							<Loading />
						) : !cashback_rate ? (
							'NO CASHBACK AVAILABLE'
						) : isCheckedIn ? (
							'CHECKED IN'
						) : (
							'CHECK IN'
						)}
					</Text>
				</Button>
			</View>
		</View>
	);
}
