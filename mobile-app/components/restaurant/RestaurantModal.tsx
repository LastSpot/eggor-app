import { View, Modal, Pressable } from 'react-native';
import { useCallback, useState, useEffect } from 'react';
import RestaurantModalContent from './RestaurantModalContent';
import { ChevronDown, Share, Heart } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import RestaurantDisplayCard from './RestaurantDisplayCard';
import { insertCheckin, recentlyCheckedIn } from '@/services/check-in';
import { getLocationImages } from '@/services/locations';
import { getCashbackRate } from '@/services/rates';
import useAuth from '@/hooks/useAuth';
import { devEnv } from '@/lib/utils';

interface RestaurantModalProps {
	restaurant: any;
	/**
	 * Control the modal visibility from outside. If omitted, the component will manage its own state.
	 */
	visible?: boolean;
	/**
	 * Callback invoked when the modal is dismissed by the user (Chevron button or system close gesture).
	 */
	onClose?: () => void;
	/**
	 * When true, the restaurant card that normally triggers the modal is hidden. Useful when you want to open the modal programmatically (e.g. from a map marker).
	 */
	hideCard?: boolean;
}

export default function RestaurantModal({
	restaurant,
	visible = false,
	onClose,
	hideCard = false,
}: RestaurantModalProps) {
	const { user } = useAuth();
	const [isModalVisible, setIsModalVisible] = useState(visible);
	// const [isFavorite, setIsFavorite] = useState(false);
	const [isCheckedIn, setIsCheckedIn] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [foodImages, setFoodImages] = useState<string[]>([]);
	const [atmosphereImages, setAtmosphereImages] = useState<string[]>([]);
	const [cashbackRate, setCashbackRate] = useState<number>(0);

	// Keep internal state in sync with external control
	useEffect(() => {
		setIsModalVisible(visible);
	}, [visible]);

	useEffect(() => {
		const getLocationInfo = async () => {
			try {
				setIsLoading(true);
				const [
					isCheckedIn,
					{ food_urls, atmosphere_urls },
					cashbackRate,
				] = await Promise.all([
					recentlyCheckedIn(restaurant.id),
					getLocationImages(
						restaurant.food_images,
						restaurant.atmosphere_images
					),
					getCashbackRate(restaurant.id),
				]);
				setIsCheckedIn(isCheckedIn);
				setFoodImages(food_urls);
				setAtmosphereImages(atmosphere_urls);
				setCashbackRate(cashbackRate);
			} catch (error) {
				// TODO: Handle error
				if (devEnv()) {
					console.error(
						`Error for restaurant modal ${restaurant.name}`
					);
					console.error(error);
				}
			} finally {
				setIsLoading(false);
			}
		};
		getLocationInfo();
	}, [restaurant]);

	const handleCheckIn = useCallback(() => {
		if (user?.id) {
			insertCheckin(user.id, restaurant.id);
			setIsCheckedIn(true);
		}
	}, [user?.id, restaurant.id]);

	const closeModal = () => {
		setIsModalVisible(false);
		onClose?.();
	};

	return (
		<View className="flex-1 bg-white">
			<Modal
				animationType="slide"
				transparent={false}
				visible={isModalVisible}
				presentationStyle="pageSheet"
				onRequestClose={closeModal}
			>
				<View className="absolute flex-row justify-between mt-6 px-4 z-10 gap-4 w-full">
					<Button
						variant="ghost"
						size="icon"
						className="bg-white rounded-full shadow-sm"
						onPress={closeModal}
					>
						<ChevronDown size={14} color="black" />
					</Button>
					<View className="flex-row gap-2">
						{/* TODO: Add share and favorite buttons */}
						{/* <Button
							variant="ghost"
							size="icon"
							className="bg-white rounded-full shadow-sm"
							onPress={() => {
								console.log(
									`Share location ${restaurant.name}`
								);
							}}
						>
							<Share size={14} color="black" />
						</Button>
						<Button
							variant="ghost"
							size="icon"
							className="bg-white rounded-full shadow-sm"
							onPress={() => {
								console.log(
									`Add to favorites ${restaurant.name}`
								);
								setIsFavorite(!isFavorite);
							}}
						>
							<Heart
								size={18}
								color={isFavorite ? 'red' : 'black'}
							/>
						</Button> */}
					</View>
				</View>
				<RestaurantModalContent
					restaurant={restaurant}
					isCheckedIn={isCheckedIn}
					handleCheckIn={handleCheckIn}
					isLoading={isLoading}
					foods_images={foodImages}
					atmosphere_images={atmosphereImages}
					cashback_rate={cashbackRate}
				/>
			</Modal>

			{/* When hideCard is true, we omit the card that normally triggers the modal */}
			{!hideCard && (
				<Pressable onPress={() => setIsModalVisible(true)}>
					<RestaurantDisplayCard
						restaurant={restaurant}
						isCheckedIn={isCheckedIn}
						handleCheckIn={handleCheckIn}
						isLoading={isLoading}
						displayImage={foodImages[0]}
						cashback_rate={cashbackRate}
					/>
				</Pressable>
			)}
		</View>
	);
}
