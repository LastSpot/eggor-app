import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import { formatDate } from '@/lib/utils';
import { getCheckins } from '@/services/check-in';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';
import { EggOff } from 'lucide-react-native';
import { useCallback } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

type PastCheckin = {
	id: string;
	checked_in_at: string;
	locations: {
		name: string;
		address: string;
	};
};

export default function Checkins() {
	const {
		data: checkins,
		isLoading,
		refetch,
	} = useQuery<PastCheckin[]>({
		queryKey: ['checkins'],
		queryFn: async () => {
			return getCheckins();
		},
	});

	useFocusEffect(
		useCallback(() => {
			refetch();
		}, [refetch]),
	);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView>
				<View className="mx-5 mt-2 flex flex-col justify-center">
					{isLoading ? (
						<View className="mt-2 flex flex-col items-center justify-center gap-5">
							<Skeleton className="mx-4 h-[100px] w-[350px] rounded-lg" />
						</View>
					) : checkins && checkins.length > 0 ? (
						checkins.map((checkin) => (
							<View
								key={checkin.id}
								className="m-2 flex flex-col rounded-lg border-0 bg-white p-4 shadow-sm"
							>
								<Text className="text-sm text-black">
									{formatDate(checkin.checked_in_at)}
								</Text>
								<Text className="font-playfair-semibold text-lg text-black">
									{checkin.locations.name}
								</Text>
								<Text className="text-sm text-black">
									{checkin.locations.address}
								</Text>
							</View>
						))
					) : (
						<View className="mt-10 flex flex-col items-center justify-center gap-5">
							<EggOff className="h-10 w-10 text-black" />
							<Text className="text-center font-playfair-semibold text-lg text-black">
								You have not checked in to any locations yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
