import FavoriteButton from '@/components/buttons/FavoriteButton';
import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/useAuth';
import { devEnv } from '@/lib/utils';
import { insertCheckin, recentlyCheckedIn } from '@/services/check-in';
import { getLocationImages } from '@/services/locations';
import { getCashbackRate } from '@/services/rates';
import { CashbackRate } from '@/types/CashbackRate';
import { Location } from '@/types/Location';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ChevronDown } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import ShareButton from '../buttons/ShareButton';
import RestaurantDisplayCard from './RestaurantDisplayCard';
import RestaurantModalContent from './RestaurantModalContent';

interface RestaurantModalProps {
	restaurant: Location;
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
	const queryClient = useQueryClient();

	const {
		data: modalData,
		isLoading,
		refetch,
	} = useQuery({
		queryKey: ['modalData', restaurant.id],
		queryFn: async () => {
			const [isCheckedIn, { food_urls, atmosphere_urls }, cashbackRates] = await Promise.all([
				recentlyCheckedIn(restaurant.id),
				getLocationImages(restaurant.food_images, restaurant.atmosphere_images),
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
					(rate) => rate.weekday === currentWeekdayName,
				)?.rate ?? '0';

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
			return insertCheckin(user.id, String(restaurant.id));
		},
		onMutate: async () => {
			await queryClient.cancelQueries({ queryKey: ['checkedIn', restaurant.id] });
			const previous = queryClient.getQueryData(['checkedIn', restaurant.id]);
			queryClient.setQueryData(['checkedIn', restaurant.id], true);
			return { previous };
		},
		onError: (error, _variables, context) => {
			if (context?.previous !== undefined) {
				queryClient.setQueryData(['checkedIn', restaurant.id], context.previous);
			}
			if (devEnv()) {
				console.error('Check-in failed:', error);
			}
		},
		onSuccess: () => {
			refetch();
			queryClient.invalidateQueries({ queryKey: ['modalData', restaurant.id] });
			// Do not invalidate the whole nearby list to avoid list refresh/blink
			queryClient.invalidateQueries({ queryKey: ['checkedIn', restaurant.id] });
		},
	});

	// Keep internal state in sync with external control
	useEffect(() => {
		setIsModalVisible(visible);
	}, [visible]);

	const handleCheckIn = useCallback(() => {
		performCheckIn();
	}, [performCheckIn]);

	const closeModal = () => {
		setIsModalVisible(false);
		onClose?.();
	};

	const isBusy = isLoading || isPending;

	return (
		<View className='bg-white'>
			<Modal
				animationType='slide'
				transparent={false}
				visible={isModalVisible}
				presentationStyle='pageSheet'
				onRequestClose={closeModal}
			>
				<View className='absolute z-10 mt-6 w-full flex-row justify-between gap-4 px-4'>
					<Button
						variant='ghost'
						size='icon'
						className='rounded-full bg-white shadow-sm'
						onPress={closeModal}
					>
						<ChevronDown
							size={18}
							color='black'
						/>
					</Button>
					<View className='flex-row gap-2'>
						{/* TODO: Add share and favorite buttons */}
						<ShareButton restaurant={restaurant} />
						<FavoriteButton restaurant={restaurant} />
					</View>
				</View>
				<RestaurantModalContent
					restaurant={restaurant}
					isCheckedIn={modalData?.isCheckedIn ?? false}
					handleCheckIn={handleCheckIn}
					isLoading={isBusy}
					foods_images={modalData?.foodImages ?? []}
					atmosphere_images={modalData?.atmosphereImages ?? []}
					cashback_rate={modalData?.cashbackRate ?? '0'}
					cashback_rates={modalData?.cashbackRates ?? []}
				/>
			</Modal>

			{/* When hideCard is true, we omit the card that normally triggers the modal */}
			{!hideCard && (
				<Pressable
					onPress={() => setIsModalVisible(true)}
					className='w-full'
				>
					<RestaurantDisplayCard
						restaurant={restaurant}
						isCheckedIn={modalData?.isCheckedIn ?? false}
						handleCheckIn={handleCheckIn}
						isLoading={isBusy}
						displayImage={modalData?.foodImages[0] ?? ''}
						cashback_rate={modalData?.cashbackRate ?? '0'}
					/>
				</Pressable>
			)}
		</View>
	);
}
