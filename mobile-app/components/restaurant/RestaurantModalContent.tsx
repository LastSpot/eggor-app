import {
	View,
	ScrollView,
	Dimensions,
	TouchableOpacity,
	Linking,
	Platform,
	Alert,
	ActionSheetIOS,
} from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { useEffect, useRef, useState } from 'react';
import { capitalizeFirstLetter } from '@/lib/utils';
import {
	EggFried,
	SquareMenu,
	CircleDollarSign,
	Utensils,
	MapPin,
} from 'lucide-react-native';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import RestaurantAtmosphereSkeleton from './RestaurantAtmosphereSkeleton';
import ImageError from '@/components/image/ImageError';

const foods_images = [
	'https://thebestchefawards.com/wp-content/uploads/2024/01/Snapinsta.app_147087835_769794590306535_869375657532267990_n_1080-1024x1024.jpg',
	'https://www.precisionorthomd.com/wp-content/uploads/2023/10/percision-blog-header-junk-food-102323.jpg',
	'https://media.cnn.com/api/v1/images/stellar/prod/gettyimages-1273516682.jpg?c=original',
	'https://media.istockphoto.com/id/1316145932/photo/table-top-view-of-spicy-food.jpg?s=612x612&w=0&k=20&c=eaKRSIAoRGHMibSfahMyQS6iFADyVy1pnPdy1O5rZ98=',
];

const atmosphere_images = [
	'https://www.aperitif.com/wp-content/uploads/2024/03/How-Much-Does-Fine-Dining-Cost-4.png',
	'https://media.timeout.com/images/105795029/750/562/image.jpg',
	'https://media.istockphoto.com/id/111861571/photo/atmosphere-restaurant-asian-fusion.jpg?s=612x612&w=0&k=20&c=Jx-YV6jHeKUu2NuMKE9KZHwEI0emGAH0MLJuSHmD4qA=',
];

const { width: screenWidth } = Dimensions.get('window');

export default function RestaurantModalContent({
	restaurant,
	isCheckedIn,
	handleCheckIn,
	isLoading,
}: {
	restaurant: any;
	isCheckedIn: boolean;
	handleCheckIn: () => void;
	isLoading: boolean;
}) {
	const scrollViewRef = useRef<ScrollView>(null);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [foodImageLoading, setFoodImageLoading] = useState(
		foods_images.map(() => true)
	);
	const [atmosphereImageLoading, setAtmosphereImageLoading] = useState(
		atmosphere_images.map(() => true)
	);
	const [foodImageError, setFoodImageError] = useState(
		foods_images.map(() => false)
	);
	const [atmosphereImageError, setAtmosphereImageError] = useState(
		atmosphere_images.map(() => false)
	);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) => {
				const nextIndex = (prevIndex + 1) % foods_images.length;
				scrollViewRef.current?.scrollTo({
					x: nextIndex * screenWidth,
					animated: true,
				});
				return nextIndex;
			});
		}, 4000);

		return () => clearInterval(interval);
	}, []);

	const handleScroll = (event: any) => {
		const contentOffset = event.nativeEvent.contentOffset;
		const currentIndex = Math.round(contentOffset.x / screenWidth);
		setCurrentIndex(currentIndex);
	};

	const handleOpenMap = async () => {
		const address = encodeURIComponent(restaurant.address);

		// Define map options with their URLs and names
		const mapOptions = [
			{
				name: 'Google Maps',
				url: `https://www.google.com/maps/search/?api=1&query=${address}`,
				scheme: 'comgooglemaps://',
			},
			{
				name: 'Apple Maps',
				url: `http://maps.apple.com/?q=${address}`,
				scheme: 'maps://',
			},
			{
				name: 'Waze',
				url: `https://waze.com/ul?q=${address}`,
				scheme: 'waze://',
			},
		];

		// Filter available apps
		const availableOptions: typeof mapOptions = [];
		for (const option of mapOptions) {
			try {
				const canOpen = await Linking.canOpenURL(option.scheme);
				if (canOpen || option.name === 'Google Maps') {
					// Always include Google Maps as fallback (web version)
					availableOptions.push(option);
				}
			} catch (error) {
				console.error(error);
				// If we can't check, include the web version
				if (option.name === 'Google Maps') {
					availableOptions.push(option);
				}
			}
		}

		const openMapApp = (url: string) => {
			Linking.openURL(url).catch((err) =>
				console.error('Error opening map:', err)
			);
		};

		if (Platform.OS === 'ios') {
			// Use ActionSheet on iOS
			const options = availableOptions.map((option) => option.name);
			options.push('Cancel');

			ActionSheetIOS.showActionSheetWithOptions(
				{
					options,
					cancelButtonIndex: options.length - 1,
				},
				(buttonIndex) => {
					if (buttonIndex < availableOptions.length) {
						openMapApp(availableOptions[buttonIndex].url);
					}
				}
			);
		} else {
			// Use Alert on Android
			const buttons = availableOptions.map((option) => ({
				text: option.name,
				onPress: () => openMapApp(option.url),
			}));

			buttons.push({
				text: 'Cancel',
				onPress: () => {},
			});

			Alert.alert(
				'Choose a map',
				'Select which app to use for directions',
				buttons
			);
		}
	};

	return (
		<View className="flex-1 flex-col bg-white">
			<ScrollView className="w-full bg-white flex flex-col mb-5">
				<ScrollView
					ref={scrollViewRef}
					horizontal={true}
					showsHorizontalScrollIndicator={false}
					pagingEnabled={true}
					className="rounded-t-2xl overflow-hidden"
					style={{ height: 250 }}
					onMomentumScrollEnd={handleScroll}
				>
					{foods_images.map((image, index) => (
						<View
							key={index}
							style={{
								width: screenWidth,
								height: 250,
							}}
						>
							{foodImageError[index] ? (
								<ImageError />
							) : (
								<>
									{foodImageLoading[index] && (
										<RestaurantAtmosphereSkeleton
											width={screenWidth}
											height={250}
										/>
									)}
									<Image
										source={image}
										style={{
											width: screenWidth,
											height: 250,
										}}
										contentFit="cover"
										transition={300}
										onLoad={() => {
											const newLoadingState = [
												...foodImageLoading,
											];
											newLoadingState[index] = false;
											setFoodImageLoading(
												newLoadingState
											);
										}}
										onError={() => {
											const newLoadingState = [
												...foodImageLoading,
											];
											newLoadingState[index] = false;
											setFoodImageLoading(
												newLoadingState
											);

											const newErrorState = [
												...foodImageError,
											];
											newErrorState[index] = true;
											setFoodImageError(newErrorState);
										}}
									/>
								</>
							)}
						</View>
					))}
				</ScrollView>
				{/* Dots indicator */}
				<View className="flex-row justify-center py-2">
					{foods_images.map((_, index) => (
						<View
							key={index}
							className={`w-2 h-2 rounded-full mx-1 ${
								index === currentIndex
									? 'bg-gray-800'
									: 'bg-gray-300'
							}`}
						/>
					))}
				</View>
				{/* Restaurant name and tags */}
				<View className="flex flex-col px-4 gap-1">
					<Text className="text-4xl font-playfair-semibold text-black">
						{restaurant.name}
					</Text>
					<Text className="font-poppins text-gray-500">
						$$$ |{' '}
						{capitalizeFirstLetter(restaurant.tags.join(', '))}
					</Text>
					<View className="flex flex-row items-center justify-between">
						<View className="flex flex-row items-center gap-2">
							<View className="flex flex-row items-center gap-2 border px-2 rounded-md border-gray-300">
								<EggFried size={12} color="#ff2056" />
								<Text className="font-poppins text-black text-sm">
									4.4
								</Text>
							</View>
							<Text className="font-poppins text-gray-500 text-sm">
								500 Reviews
							</Text>
						</View>
						<TouchableOpacity className="flex flex-row items-center gap-2">
							<Text className="text-black font-semibold text-[10px]">
								VIEW MENU
							</Text>
							<SquareMenu size={16} color="black" />
						</TouchableOpacity>
					</View>
				</View>
				{/* Cashback rate */}
				<Separator className="my-5 bg-gray-200 h-[3px]" />
				<View className="flex flex-col px-4">
					<View className="flex flex-row gap-4 items-center">
						<CircleDollarSign
							size={24}
							strokeWidth={1.5}
							color="black"
						/>
						<View>
							<Text className="text-black text-playfair-semibold">
								Cashback Rate
							</Text>
							<Text className="text-black text-playfair-semibold">
								10%
							</Text>
							<Text></Text>
						</View>
					</View>
					<Separator className="my-2 bg-gray-200 h-[1px]" />
					<View className="flex flex-row gap-4 items-center">
						<Utensils size={24} strokeWidth={1.5} color="black" />
						<View>
							<Text className="text-black text-playfair-semibold">
								Cuisine
							</Text>
							<Text className="text-black text-playfair-semibold">
								{capitalizeFirstLetter(restaurant.tags[0])}
							</Text>
							<Text></Text>
						</View>
					</View>
					<Separator className="my-2 bg-gray-200 h-[1px]" />
					<TouchableOpacity
						className="flex flex-row gap-4 items-center"
						onPress={handleOpenMap}
						activeOpacity={0.7}
					>
						<MapPin size={24} strokeWidth={1.5} color="black" />
						<View>
							<Text className="text-black text-playfair-semibold">
								Address
							</Text>
							<Text className="text-playfair-semibold text-[#ff2056]">
								{capitalizeFirstLetter(restaurant.address)}
							</Text>
							<Text className="text-xs text-gray-500 mt-1">
								Tap to get directions
							</Text>
						</View>
					</TouchableOpacity>
				</View>
				{/* Atmosphere */}
				<Separator className="my-3 bg-gray-200 h-[2px]" />
				<View className="flex flex-col px-4 mt-2 mb-2 gap-4">
					<Text className="text-playfair text-lg">Atmosphere</Text>
					<ScrollView
						horizontal={true}
						showsHorizontalScrollIndicator={false}
						className="rounded-lg overflow-hidden"
					>
						{atmosphere_images.map((image, index) => (
							<View
								key={index}
								style={{
									width: 250,
									height: 200,
									marginRight: 2,
								}}
							>
								{atmosphereImageError[index] ? (
									<ImageError />
								) : (
									<>
										{atmosphereImageLoading[index] && (
											<RestaurantAtmosphereSkeleton
												width={250}
												height={200}
												borderRadius={4}
											/>
										)}
										<Image
											source={image}
											contentFit="cover"
											style={{
												width: 250,
												height: 200,
												marginRight: 2,
												borderRadius: 4,
											}}
											onLoad={() => {
												const newLoadingState = [
													...atmosphereImageLoading,
												];
												newLoadingState[index] = false;
												setAtmosphereImageLoading(
													newLoadingState
												);
											}}
											onError={() => {
												const newLoadingState = [
													...atmosphereImageLoading,
												];
												newLoadingState[index] = false;
												setAtmosphereImageLoading(
													newLoadingState
												);

												const newErrorState = [
													...atmosphereImageError,
												];
												newErrorState[index] = true;
												setAtmosphereImageError(
													newErrorState
												);
											}}
										/>
									</>
								)}
							</View>
						))}
					</ScrollView>
				</View>
				{/* Opening Hours */}
				<Separator className="my-3 bg-gray-200 h-[3px]" />
				<View className="flex flex-col px-4">
					<Text className="text-lg text-playfair-semibold my-4">
						Opening Hours
					</Text>
					<Separator className="my-2 bg-gray-200 h-[1px]" />
					<View className="flex flex-col gap-2">
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Mon
							</Text>
							<Text className="text-black text-playfair flex-1">
								10:00AM - 10:00PM
							</Text>
						</View>
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Tue
							</Text>
							<Text className="text-black text-playfair flex-1">
								10:00AM - 10:00PM
							</Text>
						</View>
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Wed
							</Text>
							<Text className="text-black text-playfair flex-1">
								10:00AM - 10:00PM
							</Text>
						</View>
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Thu
							</Text>
							<Text className="text-black text-playfair flex-1">
								10:00AM - 10:00PM
							</Text>
						</View>
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Fri
							</Text>
							<Text className="text-black text-playfair flex-1">
								10:00AM - 10:00PM
							</Text>
						</View>
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Sat
							</Text>
							<Text className="text-black text-playfair flex-1">
								CLOSED
							</Text>
						</View>
						<View className="flex flex-row">
							<Text className="text-black font-bold w-40">
								Sun
							</Text>
							<Text className="text-black text-playfair flex-1">
								CLOSED
							</Text>
						</View>
					</View>
				</View>
			</ScrollView>
			<View className="flex flex-col w-full items-center gap-2">
				<Text className="text-black font-semibold">
					Activate Cashback
				</Text>
				<Button
					onPress={handleCheckIn}
					className="flex flex-row gap-5 w-[80%] bg-[#ff2056] rounded-full mb-8"
					disabled={isCheckedIn || isLoading}
				>
					<EggFried size={16} color="white" />
					{isCheckedIn ? (
						<Text className="text-white font-semibold !text-[10px]">
							CHECKED IN
						</Text>
					) : (
						<Text className="text-white font-semibold !text-[10px]">
							CHECK IN TO EARN 10% CASHBACK
						</Text>
					)}
				</Button>
			</View>
		</View>
	);
}
