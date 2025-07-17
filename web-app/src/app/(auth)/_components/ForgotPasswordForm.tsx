"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { forgotPassword } from "@/lib/auth/actions";

import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  email: z.string().email(),
});

export default function ForgotPasswordForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      await forgotPassword(values.email);
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      toast.error(
        "Failed to send reset password email. Please try again in a moment."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {submitted ? (
        <div className="flex flex-col gap-4 items-center justify-center">
          <div className="flex flex-row gap-2 items-center justify-center">
            <h1 className="text-2xl font-bold">Check your email</h1>
            <Image
              src="/icons/eggor-logo.png"
              alt="Logo"
              width={24}
              height={24}
              className="animate-bounce"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            We&apos;ve sent you an email to reset your password
          </p>
        </div>
      ) : (
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="cursor-pointer w-full py-3 text-lg font-medium"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Finding your account...
                </>
              ) : (
                "Reset Password"
              )}
            </Button>
          </form>
        </Form>
      )}
    </div>
  );
}
