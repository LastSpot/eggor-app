import { LoginForm } from '@/components/auth/login-form';

import Link from 'next/link';

import EggorIcon from '@/components/eggor-icon';

export default function LoginPage() {
	return (
		<div className='bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10'>
			<div className='flex w-full max-w-sm flex-col gap-6'>
				<Link
					href='/'
					className='flex items-center gap-2 self-center font-medium'
				>
					<div className='text-primary-foreground flex size-8 items-center justify-center rounded-full bg-white'>
						<EggorIcon />
					</div>
					Eggor Restaurant Portal
				</Link>
				<LoginForm />
			</div>
		</div>
	);
}
