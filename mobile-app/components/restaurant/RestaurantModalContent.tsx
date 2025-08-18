import {
	View,
	ScrollView,
	Dimensions,
	TouchableOpacity,
	Linking,
	Platform,
	Alert,
	ActionSheetIOS,
	NativeSyntheticEvent,
	NativeScrollEvent,
} from 'react-native';
import { Image } from 'expo-image';
import { Text } from '@/components/ui/text';
import { useEffect, useRef, useState } from 'react';
import { capitalizeFirstLetter } from '@/lib/utils';
import { EggFried, Utensils, MapPin, ChevronDown } from 'lucide-react-native';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import RestaurantAtmosphereSkeleton from './RestaurantAtmosphereSkeleton';
import ImageError from '@/components/image/ImageError';
import { CashbackRate } from '@/types/CashbackRate';
import {
	Collapsible,
	CollapsibleTrigger,
	CollapsibleContent,
} from '@/components/ui/collapsible';
import Animated, {
	useSharedValue,
	useAnimatedStyle,
	withTiming,
} from 'react-native-reanimated';
import { Location } from '@/types/Location';

const { width: screenWidth } = Dimensions.get('window');

export default function RestaurantModalContent({
	restaurant,
	isCheckedIn,
	handleCheckIn,
	isLoading,
	foods_images,
	atmosphere_images,
	cashback_rate,
	cashback_rates,
}: {
	restaurant: Location;
	isCheckedIn: boolean;
	handleCheckIn: () => void;
	isLoading: boolean;
	foods_images: string[];
	atmosphere_images: string[];
	cashback_rate: string;
	cashback_rates: CashbackRate[];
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
	const [openCashbackRates, setOpenCashbackRates] = useState(false);
	const rotation = useSharedValue(0);

	const animatedStyle = useAnimatedStyle(() => {
		return {
			transform: [{ rotate: `${rotation.value}deg` }],
		};
	});

	useEffect(() => {
		rotation.value = withTiming(openCashbackRates ? -180 : 0, {
			duration: 300,
		});
	}, [openCashbackRates, rotation]);

	useEffect(() => {
		const allImages = [...foods_images, ...atmosphere_images];
		if (allImages.length > 0) {
			Image.prefetch(allImages);
		}
	}, [foods_images, atmosphere_images]);

	// Auto scroll through food images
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
	}, [foods_images.length]);

	// Handle scroll through food images
	const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
		const contentOffset = event.nativeEvent.contentOffset;
		const currentIndex = Math.round(contentOffset.x / screenWidth);
		setCurrentIndex(currentIndex);
	};

	// Handle open map
	const handleOpenMap = async () => {
		const rawAddress = (restaurant?.address ?? '').toString().trim();
		if (!rawAddress) {
			Alert.alert('Address unavailable');
			return;
		}

		const address = encodeURIComponent(rawAddress);
		const googleWebUrl = `https://www.google.com/maps/search/?api=1&query=${address}`;

		if (Platform.OS === 'ios') {
			const options = ['Google Maps', 'Apple Maps', 'Cancel'];
			const cancelButtonIndex = 2;

			ActionSheetIOS.showActionSheetWithOptions(
				{ options, cancelButtonIndex },
				(buttonIndex) => {
					if (buttonIndex === 0) {
						// Google Maps (Web)
						Linking.openURL(googleWebUrl).catch((err) => {
							console.error(
								'Failed to open Google Maps (web):',
								err
							);
							Alert.alert('Unable to open Google Maps');
						});
						return;
					}

					if (buttonIndex === 1) {
						// Apple Maps (App), fallback to Apple Maps web URL
						const tryOpenApple = async () => {
							const appleAppUrl = `maps://?q=${address}`;
							const appleWebUrl = `http://maps.apple.com/?q=${address}`;
							try {
								const supported = await Linking.canOpenURL(
									appleAppUrl
								);
								if (supported) {
									await Linking.openURL(appleAppUrl);
									return;
								}
								await Linking.openURL(appleWebUrl);
							} catch (appleErr) {
								console.error(
									'Failed to open Apple Maps:',
									appleErr
								);
								Alert.alert('Unable to open Apple Maps');
							}
						};
						void tryOpenApple();
					}
				}
			);
			return;
		}

		// Non-iOS platforms: open Google Maps in the browser
		try {
			await Linking.openURL(googleWebUrl);
		} catch {
			// As a conservative fallback, try an alternative Google Maps URL
			const fallbackUrl = `http://maps.google.com/?q=${address}`;
			try {
				await Linking.openURL(fallbackUrl);
			} catch {
				Alert.alert('Unable to open maps');
			}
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
					{foods_images.length > 0 ? (
						foods_images.map((image, index) => (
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
											priority={
												index === 0 ? 'high' : 'normal'
											}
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
												setFoodImageError(
													newErrorState
												);
											}}
										/>
									</>
								)}
							</View>
						))
					) : (
						<View
							style={{
								width: screenWidth,
								height: 250,
							}}
						>
							<ImageError />
						</View>
					)}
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
					<Text
						className="text-4xl font-playfair-semibold text-black"
						numberOfLines={2}
						ellipsizeMode="tail"
					>
						{restaurant.name}
					</Text>
					{restaurant.tags.length > 0 && (
						<Text className="font-poppins text-gray-500">
							{/* $$$ |{' '} */}
							{capitalizeFirstLetter(restaurant.tags.join(', '))}
						</Text>
					)}
					{/* TODO: Add reviews and menu button */}
					{/* <View className="flex flex-row items-center justify-between">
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
					</View> */}
				</View>
				<Separator className="my-5 bg-gray-200 h-[3px]" />
				{/* Cashback rate */}
				<View className="flex flex-col px-4 gap-2">
					<Text className="text-black font-playfair-semibold text-xl">
						Cashback Rate
					</Text>
					<Collapsible
						open={openCashbackRates}
						onOpenChange={setOpenCashbackRates}
					>
						<CollapsibleTrigger>
							<View className="flex flex-row justify-between items-center border-0 shadow-sm bg-[#ff2056] rounded-lg p-4 m-2">
								<View className="flex flex-row gap-4 items-center">
									<Text className="font-bold text-sm text-white">
										{cashback_rate}%
									</Text>
									<Text className="font-bold text-sm text-white">
										TODAY
									</Text>
								</View>
								<View className="flex flex-row gap-4 items-center">
									<Text className="font-bold text-sm text-white">
										VIEW ALL WEEKDAYS
									</Text>
									<Animated.View style={animatedStyle}>
										<ChevronDown size={24} color="white" />
									</Animated.View>
								</View>
							</View>
						</CollapsibleTrigger>
						<CollapsibleContent>
							{cashback_rates?.map((rate, index) => (
								<View
									key={index}
									className="flex flex-row justify-between items-center border-0 shadow-sm bg-white rounded-lg p-4 m-2"
								>
									<View className="flex flex-row gap-4 items-center">
										<Text className="font-bold text-sm text-black">
											{rate.rate}%
										</Text>
										<Text className="font-bold text-sm text-black">
											{rate.weekday}
										</Text>
									</View>
								</View>
							))}
						</CollapsibleContent>
					</Collapsible>
				</View>
				<Separator className="my-5 bg-gray-200 h-[3px]" />
				{/* Basic info */}
				<View className="flex flex-col px-4">
					{restaurant.tags.length > 0 && (
						<>
							<View className="flex flex-row gap-4 items-center">
								<Utensils
									size={24}
									strokeWidth={1.5}
									color="black"
								/>
								<View className="flex flex-col gap-1 justify-center">
									<Text className="text-black font-playfair-semibold text-xl">
										Cuisine
									</Text>
									<Text className="text-black font-poppins text-lg mb-2">
										{capitalizeFirstLetter(
											restaurant.tags[0]
										)}
									</Text>
								</View>
							</View>
							<Separator className="my-2 bg-gray-200 h-[1px]" />
						</>
					)}

					<TouchableOpacity
						className="flex flex-row gap-4 items-center"
						onPress={handleOpenMap}
						activeOpacity={0.7}
					>
						<MapPin size={24} strokeWidth={1.5} color="black" />
						<View className="flex-1">
							<Text className="text-black font-playfair-semibold text-xl">
								Address
							</Text>
							<Text
								className="font-poppins text-[#ff2056] w-[80%]"
								numberOfLines={2}
							>
								{restaurant.address}
							</Text>
							<Text className="text-xs text-gray-500 mt-1">
								Tap to get directions
							</Text>
						</View>
					</TouchableOpacity>
				</View>
				{/* Atmosphere */}
				{atmosphere_images.length > 0 && (
					<>
						<Separator className="my-3 bg-gray-200 h-[2px]" />
						<View className="flex flex-col px-4 mt-2 mb-2 gap-4">
							<Text className="text-playfair text-lg">
								Atmosphere
							</Text>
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
												{atmosphereImageLoading[
													index
												] && (
													<RestaurantAtmosphereSkeleton
														width={250}
														height={200}
														borderRadius={4}
													/>
												)}
												<Image
													source={image}
													contentFit="cover"
													priority={
														index < 2
															? 'high'
															: 'normal'
													}
													style={{
														width: 250,
														height: 200,
														marginRight: 2,
														borderRadius: 4,
													}}
													onLoad={() => {
														const newLoadingState =
															[
																...atmosphereImageLoading,
															];
														newLoadingState[index] =
															false;
														setAtmosphereImageLoading(
															newLoadingState
														);
													}}
													onError={() => {
														const newLoadingState =
															[
																...atmosphereImageLoading,
															];
														newLoadingState[index] =
															false;
														setAtmosphereImageLoading(
															newLoadingState
														);

														const newErrorState = [
															...atmosphereImageError,
														];
														newErrorState[index] =
															true;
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
					</>
				)}
				{/* TODO: Add opening hours */}
				{/* Opening Hours */}
				{/* <Separator className="my-3 bg-gray-200 h-[3px]" />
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
				</View> */}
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
					<Text
						className="text-white font-semibold !text-[10px]"
						style={{ lineHeight: 16 }}
					>
						{isCheckedIn
							? 'CHECKED IN'
							: `CHECK IN TO EARN ${cashback_rate}% CASHBACK`}
					</Text>
				</Button>
			</View>
		</View>
	);
}
