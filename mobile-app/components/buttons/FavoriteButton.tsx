import { Button } from '@/components/ui/button';
import useAuth from '@/hooks/useAuth';
import { isFavorite, modifyFavorite } from '@/services/favorites';
import { Location } from '@/types/Location';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Heart, Loader2 } from 'lucide-react-native';
import { useEffect } from 'react';
import Animated, {
	Easing,
	useAnimatedStyle,
	useSharedValue,
	withRepeat,
	withTiming,
} from 'react-native-reanimated';

export default function FavoriteButton({ location }: { location: Location }) {
	const { user } = useAuth();
	const queryClient = useQueryClient();

	const rotation = useSharedValue(0);
	useEffect(() => {
		rotation.value = withRepeat(
			withTiming(360, { duration: 800, easing: Easing.linear }),
			-1,
			false,
		);
	}, [rotation]);

	const spinStyle = useAnimatedStyle(() => ({
		transform: [{ rotate: `${rotation.value}deg` }],
	}));

	const queryKey = ['isFavorite', user?.id, location.id] as const;

	const { data: isFavoriteData, isFetching } = useQuery({
		queryKey,
		queryFn: () => isFavorite(user!.id, location.id),
		enabled: Boolean(user?.id && location?.id),
		staleTime: 1000 * 30,
	});

	const { mutate: favorite, isPending } = useMutation({
		mutationFn: () => modifyFavorite(user!.id, location.id),
		onMutate: async () => {
			await queryClient.cancelQueries({ queryKey });
			const previous = queryClient.getQueryData<boolean>(queryKey);
			queryClient.setQueryData<boolean>(queryKey, (old) => !old);
			return { previous } as { previous: boolean | undefined };
		},
		onError: (_err, _vars, ctx) => {
			if (ctx?.previous !== undefined) {
				queryClient.setQueryData(queryKey, ctx.previous);
			}
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey });
			queryClient.invalidateQueries({ queryKey: ['favorites', user?.id] });
		},
	});

	return (
		<Button
			variant='ghost'
			size='icon'
			className='rounded-full bg-white shadow-sm active:bg-white'
			onPress={() => favorite()}
			disabled={!user?.id || isPending}
			accessibilityRole='button'
			accessibilityLabel={isFavoriteData ? 'Remove from favorites' : 'Add to favorites'}
		>
			{isFetching || isPending ? (
				<Animated.View style={spinStyle}>
					<Loader2
						size={18}
						color='#ff2056'
					/>
				</Animated.View>
			) : (
				<Heart
					size={18}
					color={isFavoriteData ? '#ff2056' : 'black'}
					fill={isFavoriteData ? '#ff2056' : 'none'}
					strokeWidth={2.25}
				/>
			)}
		</Button>
	);
}
