import { Text } from 'react-native';
import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, checkLinkSession } from '@/services/plaid';
import { useQuery } from '@tanstack/react-query';
import { LinkSuccess, create, open } from 'react-native-plaid-link-sdk';
import { devEnv } from '@/lib/utils';

export default function AddBankButton({
	onSuccess,
	loading,
}: {
	onSuccess: () => void;
	loading: boolean;
}) {
	const {
		data: linkToken,
		isLoading,
		refetch,
	} = useQuery({
		queryKey: ['linkToken'],
		queryFn: async () => {
			const token = await getPlaidLinkToken();
			create({ token: token });
			return token;
		},
	});

	const handleSuccess = async (success: LinkSuccess) => {
		try {
			await checkLinkSession(success.metadata, success.publicToken);
			onSuccess();
		} catch (error) {
			if (devEnv()) {
				console.error('Error checking link session:', error);
			}
		}
	};

	const handleExit = async () => {
		refetch();
	};

	const handleClick = () => {
		if (!linkToken) return;

		try {
			open({ onSuccess: handleSuccess, onExit: handleExit });
		} catch (error) {
			if (devEnv()) {
				console.error('Error opening link:', error);
			}
		}
	};

	return (
		<Button
			onPress={handleClick}
			className="mt-10 bg-[#ff2056] rounded-3xl mb-10 p-2 mx-5"
			disabled={isLoading || !linkToken || loading}
		>
			<Text className="text-white text-xl font-playfair-semibold">
				{isLoading || loading ? 'Loading...' : 'Add bank account'}
			</Text>
		</Button>
	);
}
