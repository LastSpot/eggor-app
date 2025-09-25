import FavoriteButton from '@/components/buttons/FavoriteButton';
import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/useAuth';
import { getCurrentWeekdayRate } from '@/lib/utils';
import { insertCheckin, recentlyCheckedIn } from '@/services/check-in';
import { getLocationImages } from '@/services/locations';
import { getCashbackRate } from '@/services/rates';

import { Location } from '@/types/Location';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ChevronDown } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { Modal, Pressable, View } from 'react-native';
import ShareButton from '../buttons/ShareButton';
import RestaurantDisplayCard from './RestaurantDisplayCard';
import RestaurantModalContent from './RestaurantModalContent';

interface RestaurantModalProps {
	location: Location;
	visible?: boolean;
	onClose?: () => void;
	hideCard?: boolean;
}

export default function RestaurantModal({
	location,
	visible = false,
	onClose,
	hideCard = false,
}: RestaurantModalProps) {
	const { user } = useAuth();
	const [isModalVisible, setIsModalVisible] = useState(visible);

	const {
		data: isCheckedIn,
		isFetching: isCheckedInFetching,
		refetch,
	} = useQuery({
		queryKey: ['checkedIn', location.id],
		queryFn: () => recentlyCheckedIn(location.id),
	});

	const { data: images, isFetching: isImagesFetching } = useQuery({
		queryKey: ['images', location.id],
		queryFn: () => getLocationImages(location.food_images, location.atmosphere_images),
	});

	const { data: cashbackRate, isFetching: isCashbackRateFetching } = useQuery({
		queryKey: ['cashbackRate', location.id],
		queryFn: () => getCashbackRate(location.id),
		select: (data) => {
			return {
				cashback_rate: getCurrentWeekdayRate(data),
				cashback_rates: data,
			};
		},
	});

	const { mutate: performCheckIn, isPending } = useMutation({
		mutationFn: () => {
			if (!user?.id) throw new Error('User is not authenticated.');
			return insertCheckin(user.id, location.id);
		},
		onMutate: async () => {
			refetch();
		},
		onSuccess: () => {},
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

	const isBusy = isCheckedInFetching || isImagesFetching || isCashbackRateFetching || isPending;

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
						className='rounded-full bg-white shadow-sm active:bg-white'
						onPress={closeModal}
					>
						<ChevronDown
							size={18}
							color='black'
						/>
					</Button>
					<View className='flex-row gap-2'>
						{/* TODO: Add share and favorite buttons */}
						<ShareButton location={location} />
						<FavoriteButton location={location} />
					</View>
				</View>
				<RestaurantModalContent
					location={location}
					isCheckedIn={isCheckedIn ?? false}
					handleCheckIn={handleCheckIn}
					isLoading={isBusy}
					foods_images={images?.food_urls ?? []}
					atmosphere_images={images?.atmosphere_urls ?? []}
					cashback_rate={cashbackRate?.cashback_rate ?? 0}
					cashback_rates={cashbackRate?.cashback_rates ?? []}
					login={user?.id ? true : false}
				/>
			</Modal>

			{/* When hideCard is true, we omit the card that normally triggers the modal */}
			{!hideCard && (
				<Pressable
					onPress={() => setIsModalVisible(true)}
					className='w-full'
				>
					<RestaurantDisplayCard
						location={location}
						isCheckedIn={isCheckedIn ?? false}
						handleCheckIn={handleCheckIn}
						isLoading={isBusy}
						displayImage={images?.food_urls[0] ?? ''}
						cashback_rate={cashbackRate?.cashback_rate ?? 0}
					/>
				</Pressable>
			)}
		</View>
	);
}
