import Contact from '@/components/settings/contact';
import Profile from '@/components/settings/profile';

export default function SettingsPage() {
	return (
		<div className='flex flex-1 flex-col gap-4 bg-white'>
			<h1 className='text-3xl font-bold'>Settings</h1>
			<h2 className='mb-5 text-lg font-semibold'>Manage your account</h2>
			<div className='flex h-fit flex-1 flex-col justify-between gap-4 md:flex-row'>
				<Profile />
				<Contact />
			</div>
		</div>
	);
}
