import { Text } from 'react-native';
import { Button } from '@/components/ui/button';
import { getPlaidLinkToken, checkLinkSession } from '@/services/plaid';
import { useState, useEffect } from 'react';

import { LinkSuccess, create, open } from 'react-native-plaid-link-sdk';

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
			console.error('Plaid link success handling failed', error);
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
			console.error('Plaid link exit handling failed', error);
		} finally {
			setLoading(false);
		}
	};

	const handleClick = () => {
		if (!linkReady) return;

		try {
			open({ onSuccess: handleSuccess, onExit: handleExit });
		} catch (error) {
			console.error('Error opening Plaid link', error);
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
				console.error('Token initialization error', error);
			} finally {
				setLoading(false);
			}
		};

		getToken();
	}, [setLoading]);

	return (
		<Button
			onPress={handleClick}
			className="mt-10 bg-[#E63946] rounded-3xl mb-10"
			disabled={loading || !linkReady}
		>
			<Text className="text-white">
				{loading ? 'Loading...' : 'Add bank account'}
			</Text>
		</Button>
	);
}
