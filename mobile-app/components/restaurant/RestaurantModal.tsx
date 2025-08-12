import { View, Modal, Pressable } from 'react-native';
import { useCallback, useState, useEffect } from 'react';
import RestaurantModalContent from './RestaurantModalContent';
import { ChevronDown } from 'lucide-react-native';
import { Button } from '@/components/ui/button';
import RestaurantDisplayCard from './RestaurantDisplayCard';
import { insertCheckin, recentlyCheckedIn } from '@/services/check-in';
import { getLocationImages } from '@/services/locations';
import { getCashbackRate } from '@/services/rates';
import useAuth from '@/hooks/useAuth';
import { devEnv } from '@/lib/utils';
import { useQuery, useMutation } from '@tanstack/react-query';
import { CashbackRate } from '@/types/CashbackRate';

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

	const {
		data: modalData,
		isLoading,
		refetch,
	} = useQuery({
		queryKey: ['modalData', restaurant.id],
		queryFn: async () => {
			const [isCheckedIn, { food_urls, atmosphere_urls }, cashbackRates] =
				await Promise.all([
					recentlyCheckedIn(restaurant.id),
					getLocationImages(
						restaurant.food_images,
						restaurant.atmosphere_images
					),
					getCashbackRate(restaurant.id),
				]);

			const weekdays = [
				'Sunday',
				'Monday',
				'Tuesday',
				'Wednesday',
				'Thursday',
				'Friday',
				'Saturday',
			];
			const currentWeekday = new Date().getDay();
			const currentWeekdayName = weekdays[currentWeekday];

			const todaysRate =
				(cashbackRates as CashbackRate[])?.find(
					(rate) => rate.weekday === currentWeekdayName
				)?.rate ?? 0;

			return {
				isCheckedIn,
				foodImages: food_urls,
				atmosphereImages: atmosphere_urls,
				cashbackRate: todaysRate,
				cashbackRates,
			};
		},
	});

	const { mutate: performCheckIn, isPending } = useMutation({
		mutationFn: () => {
			if (!user?.id) {
				throw new Error('User is not authenticated.');
			}
			return insertCheckin(user.id, restaurant.id);
		},
		onSuccess: () => {
			refetch();
		},
		onError: (error) => {
			if (devEnv()) {
				console.error('Check-in failed:', error);
			}
		},
	});

	// Keep internal state in sync with external control
	useEffect(() => {
		setIsModalVisible(visible);
	}, [visible]);
	// 	const getLocationInfo = async () => {
	// 		try {
	// 			setIsLoading(true);
	// 			const [
	// 				isCheckedIn,
	// 				{ food_urls, atmosphere_urls },
	// 				cashbackRate,
	// 			] = await Promise.all([
	// 				recentlyCheckedIn(restaurant.id),
	// 				getLocationImages(
	// 					restaurant.food_images,
	// 					restaurant.atmosphere_images
	// 				),
	// 				getCashbackRate(restaurant.id),
	// 			]);
	// 			setIsCheckedIn(isCheckedIn);
	// 			setFoodImages(food_urls);
	// 			setAtmosphereImages(atmosphere_urls);
	// 			setCashbackRate(cashbackRate);
	// 		} catch (error) {
	// 			// TODO: Handle error
	// 			if (devEnv()) {
	// 				console.error(
	// 					`Error for restaurant modal ${restaurant.name}`
	// 				);
	// 				console.error(error);
	// 			}
	// 		} finally {
	// 			setIsLoading(false);
	// 		}
	// 	};
	// 	getLocationInfo();
	// }, [restaurant]);

	const handleCheckIn = useCallback(() => {
		performCheckIn();
	}, [performCheckIn]);

	const closeModal = () => {
		setIsModalVisible(false);
		onClose?.();
	};

	const isBusy = isLoading || isPending;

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
					isCheckedIn={modalData?.isCheckedIn ?? false}
					handleCheckIn={handleCheckIn}
					isLoading={isBusy}
					foods_images={modalData?.foodImages ?? []}
					atmosphere_images={modalData?.atmosphereImages ?? []}
					cashback_rate={modalData?.cashbackRate ?? 0}
					cashback_rates={modalData?.cashbackRates ?? []}
				/>
			</Modal>

			{/* When hideCard is true, we omit the card that normally triggers the modal */}
			{!hideCard && (
				<Pressable onPress={() => setIsModalVisible(true)}>
					<RestaurantDisplayCard
						restaurant={restaurant}
						isCheckedIn={modalData?.isCheckedIn ?? false}
						handleCheckIn={handleCheckIn}
						isLoading={isBusy}
						displayImage={modalData?.foodImages[0] ?? ''}
						cashback_rate={modalData?.cashbackRate ?? 0}
					/>
				</Pressable>
			)}
		</View>
	);
}
