import { View, SafeAreaView, ScrollView } from 'react-native';
import { Text } from '@/components/ui/text';
import { useQuery } from '@tanstack/react-query';
import { getCheckins } from '@/services/check-in';
import { formatDate } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { EggOff } from 'lucide-react-native';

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
		}, [refetch])
	);

	return (
		<SafeAreaView className="flex-1 bg-white">
			<ScrollView>
				<View className="flex flex-col mx-5 mt-2 justify-center">
					{isLoading ? (
						<View className="flex flex-col items-center justify-center gap-5 mt-2">
							<Skeleton className="h-[100px] w-[350px] mx-4 rounded-lg" />
						</View>
					) : checkins && checkins.length > 0 ? (
						checkins.map((checkin) => (
							<View
								key={checkin.id}
								className="flex flex-col border-0 shadow-sm bg-white rounded-lg p-4 m-2"
							>
								<Text className="text-black text-sm">
									{formatDate(checkin.checked_in_at)}
								</Text>
								<Text className="text-black text-lg font-playfair-semibold">
									{checkin.locations.name}
								</Text>
								<Text className="text-black text-sm">
									{checkin.locations.address}
								</Text>
							</View>
						))
					) : (
						<View className="flex flex-col items-center justify-center mt-10 gap-5">
							<EggOff className="w-10 h-10 text-black" />
							<Text className="text-black text-lg font-playfair-semibold text-center">
								You have not checked in to any locations yet.
							</Text>
						</View>
					)}
				</View>
			</ScrollView>
		</SafeAreaView>
	);
}
