'use client';

import { Button } from '@/components/ui/button';
import {
	Form,
	FormControl,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';

import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { updatePassword } from '@/services/auth';
import { Eye, EyeOff, Loader2, PartyPopper } from 'lucide-react';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

const formSchema = z
	.object({
		newPassword: z
			.string()
			.min(8, {
				message: 'Password must be at least 8 characters long',
			})
			.regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]{8,}$/, {
				message: `Password must contain the following:
				- At least one uppercase letter,
				- At least one lowercase letter,
				- At least one number,
				- At least one special character(@$!#%*?&).`,
			}),
		confirmPassword: z.string(),
	})
	.refine((data) => data.newPassword === data.confirmPassword, {
		message: 'Passwords do not match',
		path: ['confirmPassword'],
	});

export default function ResetPassword() {
	const [showPassword, setShowPassword] = useState(false);
	const [secondsLeft, setSecondsLeft] = useState(3);
	const router = useRouter();

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			newPassword: '',
			confirmPassword: '',
		},
	});

	const {
		mutate: update,
		isPending,
		isSuccess,
	} = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) => updatePassword(values.newPassword),
		onError: () => {
			toast.error('Error resetting password');
		},
		onSuccess: () => {
			setTimeout(() => {
				router.push('/dashboard');
			}, 3000);
		},
	});

	useEffect(() => {
		if (!isSuccess) return;
		const id = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
		return () => clearTimeout(id);
	}, [isSuccess, secondsLeft]);

	if (isSuccess) {
		return (
			<div className='mx-10 mt-40 flex h-screen flex-col items-center gap-4 text-center'>
				<PartyPopper
					className='h-10 w-10'
					color='#ff0256'
				/>
				<h1 className='font-poppins text-lg font-semibold text-[#ff0256]'>
					Password updated successfully
				</h1>
				<h2 className='font-poppins text-gray-800'>
					You can now login with your new password. Redirecting to dashboard in{' '}
					{secondsLeft}
					&nbsp;second{secondsLeft !== 1 ? 's' : ''}...
				</h2>
			</div>
		);
	}

	return (
		<div className='flex justify-center'>
			<div className='mx-5 w-full max-w-md'>
				<Form {...form}>
					<form
						onSubmit={form.handleSubmit((values) => update(values))}
						className='font-poppins mt-10 flex flex-col justify-center gap-6'
					>
						<h1 className='font-playfair text-4xl font-bold text-[#ff0256]'>
							Reset Your Password
						</h1>
						<FormField
							control={form.control}
							name='newPassword'
							render={({ field }) => (
								<FormItem className='gap-4'>
									<FormLabel className='text-gray-500'>
										Choose a new password
									</FormLabel>
									<FormControl>
										<div className='relative'>
											<Input
												id='newPassword'
												type={showPassword ? 'text' : 'password'}
												placeholder='Password'
												{...field}
											/>
											<button
												type='button'
												onClick={() => setShowPassword(!showPassword)}
												className='text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transform'
											>
												{showPassword ? (
													<EyeOff className='h-4 w-4' />
												) : (
													<Eye className='h-4 w-4' />
												)}
											</button>
										</div>
									</FormControl>
									<FormMessage className='whitespace-pre-line' />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name='confirmPassword'
							render={({ field }) => (
								<FormItem>
									<FormLabel className='text-gray-500'>
										Confirm your password
									</FormLabel>
									<FormControl>
										<Input
											id='confirmPassword'
											type='password'
											placeholder='Confirm Password'
											{...field}
										/>
									</FormControl>
									<FormDescription className='text-[12px] text-gray-500'>
										Must match the password you above.
									</FormDescription>
									<FormMessage />
								</FormItem>
							)}
						/>
						<Button
							type='submit'
							className='mt-4 w-full cursor-pointer p-4 text-lg font-medium'
							disabled={isPending}
						>
							{isPending ? (
								<>
									<Loader2 className='mr-2 h-4 w-4 animate-spin' />
									UPDATING PASSWORD...
								</>
							) : (
								'UPDATE PASSWORD'
							)}
						</Button>
					</form>
				</Form>
			</div>
		</div>
	);
}
