'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn, isValidEmail } from '@/lib/utils';
import { MailCheck } from 'lucide-react';

import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from '@/components/ui/form';
import { forgotPassword } from '@/services/auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const formSchema = z.object({
	email: z.string().refine(isValidEmail, {
		message: 'Invalid email address',
	}),
});

export function ForgotPasswordForm({ className, ...props }: React.ComponentProps<'div'>) {
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: '',
		},
	});

	const { mutate, isPending, isSuccess } = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) => forgotPassword(values.email),
		onError: () => {
			toast.error('Error sending reset link. Please try again later.');
		},
		onMutate: () => {
			form.resetField('email');
		},
	});

	if (isSuccess) {
		return (
			<div className='mx-5 w-full max-w-md'>
				<Card>
					<CardContent className='flex flex-col items-center gap-4 py-8 text-center'>
						<MailCheck
							className='h-10 w-10'
							color='#ff0256'
						/>
						<h1 className='font-playfair text-2xl font-bold text-[#ff0256]'>
							Check your email
						</h1>
						<p className='font-poppins text-sm text-gray-600'>
							We sent a password reset link to your email. Follow the instructions to
							set a new password.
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
					<CardTitle>Forgot your password?</CardTitle>
					<CardDescription>Enter your email below to reset your password</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form
							onSubmit={form.handleSubmit((values) => mutate(values))}
							className='space-y-8'
						>
							<FormField
								control={form.control}
								name='email'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Email</FormLabel>
										<FormControl>
											<Input
												placeholder='Email'
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<Button
								type='submit'
								className='w-full cursor-pointer'
								disabled={isPending}
							>
								{isPending ? 'Sending reset link...' : 'Forgot password'}
							</Button>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
