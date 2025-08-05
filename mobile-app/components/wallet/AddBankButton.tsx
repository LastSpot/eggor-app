import { Text } from 'react-native';
import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, checkLinkSession } from '@/services/plaid';
import { useState, useEffect } from 'react';
import { LinkSuccess, create, open } from 'react-native-plaid-link-sdk';
import { devEnv } from '@/lib/utils';

export default function AddBankButton({
	onSuccess,
	loading,
	setLoading,
}: {
	onSuccess: () => void;
	loading: boolean;
	setLoading: (loading: boolean) => void;
}) {
	const [linkReady, setLinkReady] = useState(false);

	const handleSuccess = async (success: LinkSuccess) => {
		try {
			setLoading(true);
			await checkLinkSession(success.metadata, success.publicToken);
			onSuccess();
		} catch (error) {
			if (devEnv()) {
				console.error('Error checking link session:', error);
			}
		} finally {
			setLoading(false);
		}
	};

	const handleExit = async () => {
		try {
			setLoading(true);
			const token = await getPlaidLinkToken();
			create({ token: token });
			setLinkReady(true);
		} catch (error) {
			if (devEnv()) {
				console.error('Error getting link token:', error);
			}
		} finally {
			setLoading(false);
		}
	};

	const handleClick = () => {
		if (!linkReady) return;

		try {
			open({ onSuccess: handleSuccess, onExit: handleExit });
		} catch (error) {
			if (devEnv()) {
				console.error('Error opening link:', error);
			}
		}
	};

	useEffect(() => {
		const getToken = async () => {
			setLoading(true);
			try {
				const token = await getPlaidLinkToken();
				create({ token: token });
				setLinkReady(true);
			} catch (error) {
				if (devEnv()) {
					console.error('Error getting link token:', error);
				}
			} finally {
				setLoading(false);
			}
		};

		getToken();
	}, [setLoading]);

	return (
		<Button
			onPress={handleClick}
			className="mt-10 bg-[#ff2056] rounded-3xl mb-10 p-2 mx-5"
			disabled={loading || !linkReady}
		>
			<Text className="text-white text-xl font-playfair-semibold">
				{loading ? 'Loading...' : 'Add bank account'}
			</Text>
		</Button>
	);
}
