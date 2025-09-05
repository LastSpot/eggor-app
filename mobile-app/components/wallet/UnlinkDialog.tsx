import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { devEnv } from '@/lib/utils';
import { unlinkBank } from '@/services/plaid';
import { Link2Off } from 'lucide-react-native';
import { Text } from 'react-native';

export default function UnlinkDialog({
	institution_id,
	loading,
	onSuccess,
}: {
	institution_id: string;
	loading: boolean;
	onSuccess: () => void;
}) {
	const handleUnlink = async () => {
		try {
			await unlinkBank(institution_id);
			onSuccess();
		} catch (error) {
			if (devEnv()) {
				console.error('Error unlinking bank account:', error);
			}
		}
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button
					variant='link'
					size='icon'
					disabled={loading}
				>
					<Link2Off color='#ff2056' />
				</Button>
			</DialogTrigger>
			<DialogContent className='bg-white'>
				<DialogHeader>
					<DialogTitle className='text-lg font-semibold text-[#FF2056]'>
						<Text className='text-black'>Are you absolutely sure?</Text>
					</DialogTitle>
				</DialogHeader>
				<DialogDescription>
					<Text className='text-center text-black'>
						This action cannot be undone. This will remove this bank and all of its
						associated accounts. Furthermore, you will no longer receive any rewards
						using payment methods linked to this bank.
					</Text>
				</DialogDescription>
				<DialogFooter>
					<DialogClose asChild>
						<Button
							variant='outline'
							className='bg-white text-black active:bg-white active:text-black'
						>
							<Text
								className='text-center font-poppins-medium text-lg'
								style={{ lineHeight: 20 }}
							>
								Cancel
							</Text>
						</Button>
					</DialogClose>
					<DialogClose asChild>
						<Button
							onPress={handleUnlink}
							className='bg-[#FF2056] active:bg-[#FF2056]'
							disabled={loading}
						>
							<Text
								className='font-poppins-medium text-lg text-white'
								style={{ lineHeight: 22 }}
							>
								{loading ? 'Unlinking...' : 'Unlink'}
							</Text>
						</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
