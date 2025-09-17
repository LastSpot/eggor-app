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
import { Eye, EyeOff, LockKeyholeOpen } from 'lucide-react';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { cn } from '@/lib/utils';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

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

export function ResetPasswordForm({ className, ...props }: React.ComponentProps<'div'>) {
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

	const { mutate, isPending, isSuccess } = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) => updatePassword(values.newPassword),
		onError: () => {
			toast.error('Error resetting password');
		},
		onSuccess: () => {
			setTimeout(() => {
				router.push('/home');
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
			<div className='mx-5 w-full max-w-md'>
				<Card>
					<CardContent className='flex flex-col items-center gap-4 py-8 text-center'>
						<LockKeyholeOpen
							className='h-10 w-10'
							color='#ff0256'
						/>
						<h1 className='font-playfair text-2xl font-bold text-[#ff0256]'>
							Password updated successfully
						</h1>
						<p className='font-poppins text-sm text-gray-600'>
							Redirecting back in {secondsLeft} second
							{secondsLeft !== 1 ? 's' : ''}...
						</p>
					</CardContent>
				</Card>
			</div>
		);
	}

	return (
		<div
			className={cn('flex flex-col gap-6', className)}
			{...props}
		>
			<Card>
				<CardHeader>
					<CardTitle>Reset your password</CardTitle>
					<CardDescription>
						Enter your new password below to update your password
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit((values) => mutate(values))}
							className='space-y-8'
						>
							<FormField
								control={form.control}
								name='newPassword'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Password</FormLabel>
										<FormControl>
											<div className='relative'>
												<Input
													type={showPassword ? 'text' : 'password'}
													placeholder='Password'
													disabled={isPending}
													{...field}
												/>
												<Button
													size='icon'
													variant='ghost'
													type='button'
													onClick={() => setShowPassword(!showPassword)}
													className='text-muted-foreground hover:text-foreground absolute top-1/2 right-3 -translate-y-1/2 transform hover:bg-transparent'
												>
													{showPassword ? (
														<EyeOff className='h-4 w-4' />
													) : (
														<Eye className='h-4 w-4' />
													)}
												</Button>
											</div>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='confirmPassword'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Confirm your password</FormLabel>
										<FormControl>
											<Input
												id='confirmPassword'
												type='password'
												placeholder='Confirm Password'
												disabled={isPending}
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
								className='w-full cursor-pointer'
								disabled={
									isPending || !form.formState.isDirty || !form.formState.isValid
								}
							>
								{isPending ? 'Updating password...' : 'Update password'}
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
