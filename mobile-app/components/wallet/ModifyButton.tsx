import { Button } from '@/components/ui/button';
import { getAccessTokenByInstitutionId, getPlaidLinkToken } from '@/services/plaid';
import { SquarePen } from 'lucide-react-native';
import { Alert } from 'react-native';
import { create, open } from 'react-native-plaid-link-sdk';

export default function ModifyButton({
	institution_id,
	loading,
	onSuccess,
}: {
	institution_id: string;
	loading: boolean;
	onSuccess: () => void;
}) {
	const handleSuccess = () => {
		onSuccess();
	};

	const onExit = () => {};

	const handleClick = async () => {
		try {
			const access_token = await getAccessTokenByInstitutionId(institution_id);
			const link_token = await getPlaidLinkToken(access_token);
			create({ token: link_token });
			open({ onSuccess: handleSuccess, onExit });
		} catch {
			Alert.alert('Error creating update link');
		}
	};

	return (
		<Button
			variant='link'
			size='icon'
			onPress={handleClick}
			disabled={loading}
		>
			<SquarePen size={20} />
		</Button>
	);
}
