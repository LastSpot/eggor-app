import { View } from 'react-native';
import { Image } from 'expo-image';
import { Button } from '@/components/ui/button';
import { capitalizeFirstLetter } from '@/lib/utils';
import { Text } from '@/components/ui/text';

const eggor_icon = require('@/assets/img/EGGOR-ICON-BG-TRANSPARENT.png');

export default function RestaurantDisplayCard({
	restaurant,
	isCheckedIn,
	handleCheckIn,
	isLoading,
	displayImage,
	cashback_rate,
}: {
	restaurant: any;
	isCheckedIn: boolean;
	handleCheckIn: () => void;
	isLoading: boolean;
	displayImage: string;
	cashback_rate: string;
}) {
	return (
		<View
			className="flex flex-col w-full rounded-2xl border-0 mb-4 shadow-lg bg-white"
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
			<View className="relative overflow-hidden rounded-t-2xl">
				<Image
					source={displayImage}
					className="w-full h-48"
					placeholder={eggor_icon}
					placeholderContentFit="contain"
					contentFit="cover"
					style={{
						width: '100%',
						height: 192,
					}}
				/>
				{/* Rewards Badge */}
				<View
					className="absolute top-3 right-3 bg-[#ff2056] rounded-full w-16 h-16 items-center justify-center"
					style={{
						backgroundColor: '#ff2056',
						width: 56,
						height: 56,
						borderRadius: 28,
					}}
				>
					<Text className="text-white font-bold text-sm">
						{cashback_rate}%
					</Text>
					<Text className="text-white font-medium text-[8px]">
						REWARDS
					</Text>
				</View>
			</View>

			{/* Content */}
			<View className="flex flex-row justify-between items-center p-4">
				<View className="flex flex-col gap-2 justify-center">
					{/* Restaurant Name and Logo */}
					<View className="flex flex-row gap-2 items-center">
						<Image
							source={{ uri: restaurant.logo_url }}
							className="w-8 h-8 rounded-2xl"
							placeholder={eggor_icon}
							placeholderContentFit="contain"
							contentFit="cover"
							cachePolicy="memory-disk"
							style={{
								width: 32,
								height: 32,
								borderRadius: 8,
							}}
						/>
						<Text className="text-lg font-playfair-semibold text-black">
							{restaurant.name}
						</Text>
					</View>

					{/* Price & Cuisine Type */}
					<Text className="text-gray-500 text-sm mb-2 font-poppins-medium">
						{/* $$$ |{' '} */}
						{capitalizeFirstLetter(restaurant.tags.join(', '))}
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
				{isCheckedIn ? (
					<Button
						className="bg-[#ff2056] rounded-full py-3 items-center"
						disabled
					>
						<Text className="text-white font-semibold">
							CHECKED IN
						</Text>
					</Button>
				) : (
					<Button
						className="bg-[#ff2056] rounded-full py-3 items-center"
						onPress={handleCheckIn}
						disabled={isLoading}
					>
						<Text className="text-white font-semibold">
							CHECK IN
						</Text>
					</Button>
				)}
			</View>
		</View>
	);
}
