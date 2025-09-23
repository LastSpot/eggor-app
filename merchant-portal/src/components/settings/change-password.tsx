'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { updatePassword } from '@/services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff, KeySquare } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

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

export default function ChangePassword() {
	const [showPassword, setShowPassword] = useState(false);

	const { mutate, isPending } = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) => updatePassword(values.newPassword),
		onError: () => {
			toast.error('Error updating password');
		},
		onSuccess: () => {
			toast.success('Password updated successfully');
			form.reset();
		},
	});

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		mode: 'onChange',
		defaultValues: {
			newPassword: '',
			confirmPassword: '',
		},
	});

	return (
		<div className='w-full'>
			<Card>
				<CardHeader>
					<CardTitle className='flex flex-row items-center gap-2'>
						<KeySquare />
						Password
					</CardTitle>
					<CardDescription>Update your password</CardDescription>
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
										<FormLabel>New password</FormLabel>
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
										<FormLabel>Confirm Password</FormLabel>
										<FormControl>
											<Input
												placeholder='Confirm Password'
												type='password'
												disabled={isPending}
												{...field}
											/>
										</FormControl>
										<FormMessage className='whitespace-pre-line' />
									</FormItem>
								)}
							/>
							<div className='flex justify-end'>
								<Button
									type='submit'
									className='cursor-pointer'
									disabled={
										isPending ||
										!form.formState.isDirty ||
										!form.formState.isValid
									}
								>
									{isPending ? 'Updating password...' : 'Update password'}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
