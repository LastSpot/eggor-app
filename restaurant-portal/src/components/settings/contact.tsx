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
import { isValidEmail } from '@/lib/utils';
import { getContact, updateContact } from '@/services/contact';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Mail } from 'lucide-react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const formSchema = z.object({
	email: z.string().refine(isValidEmail, {
		message: 'Invalid email address',
	}),
	phone: z
		.string()
		.regex(/^[0-9-]+$/, { message: 'Only numbers and hyphens are allowed' })
		.refine((v) => (v.match(/-/g)?.length || 0) <= 2, {
			message: 'At most 2 hyphens are allowed',
		})
		.refine((v) => v.replace(/\D/g, '').length === 10, {
			message: 'Must contain exactly 10 digits',
		}),
});

export default function Contact() {
	const { data, isFetching, refetch } = useQuery({
		queryKey: ['contact'],
		queryFn: getContact,
	});

	const { mutate, isPending } = useMutation({
		mutationFn: (values: z.infer<typeof formSchema>) =>
			updateContact(values.email, values.phone),
		onError: () => {
			toast.error('Error updating contact');
		},
		onSuccess: () => {
			toast.success('Contact updated successfully');
			refetch();
		},
	});

	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			email: '',
			phone: '',
		},
	});

	useEffect(() => {
		if (!data) return;
		form.reset({
			// keep existing values unless you want to overwrite them
			...form.getValues(),
			email: data.email ?? '',
			phone: data.phone ?? '',
		});
	}, [data, form]);

	return (
		<div className='w-full'>
			<Card>
				<CardHeader>
					<CardTitle className='flex flex-row items-center gap-2'>
						<Mail />
						Contact
					</CardTitle>
					<CardDescription>Update your contact information</CardDescription>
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
												type='email'
												placeholder='Email'
												disabled={isFetching || isPending}
												{...field}
											/>
										</FormControl>
										<FormMessage />
									</FormItem>
								)}
							/>
							<FormField
								control={form.control}
								name='phone'
								render={({ field }) => (
									<FormItem>
										<FormLabel>Phone</FormLabel>
										<FormControl>
											<Input
												placeholder='+1'
												disabled={isFetching || isPending}
												maxLength={12}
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
									disabled={isPending || isFetching || !form.formState.isDirty}
								>
									{isPending ? 'Updating contact...' : 'Update contact'}
								</Button>
							</div>
						</form>
					</Form>
				</CardContent>
			</Card>
		</div>
	);
}
