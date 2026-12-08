'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';
import { signIn } from 'next-auth/react';

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/toast';
import { signInSchema } from '@/schemas/signInSchema';

export default function SignInForm() {
  const router = useRouter();
  // const { toast } = useToast();

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof signInSchema>) => {
  const result = await signIn('credentials', {
    redirect: false,
    identifier: data.identifier,
    password: data.password,
  });

  if (result?.error) {
    if (result.error === 'CredentialsSignin') {
      toast.add({
        title: 'Login Failed',
        description: 'Incorrect username or password',
        type: 'error',
      });
    } else {
      toast.add({
        title: 'Error',
        description: result.error,
        type: 'error',
      });
    }
  }

  if (result?.url) {
    toast.add({
      title: 'Login Successful',
      description: 'You have successfully signed in.',
      type: 'success',
    });

    router.replace('/dashboard');
  }
};

  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-[#0b0908] via-[#552a12] to-[#f97316] bg-fixed">
      <div className="w-full max-w-md p-8 space-y-8 rounded-lg bg-[#1a1816] text-white shadow-md">

        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6 text-orange-500">
            Welcome Back to True Feedback
          </h1>
          <p className="mb-4">
            Sign in to continue your secret conversations
          </p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

          <FieldGroup>

            {/* Identifier Field */}
            <Controller
              name="identifier"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Email/Username
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    className="border-orange-500 text-white focus-visible:border-orange-500 focus-visible:ring-orange-500/50"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Password Field */}
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Password
                  </FieldLabel>

                  <Input
                    {...field}
                    id={field.name}
                    type="password"
                    className="border-orange-500 text-white focus-visible:border-orange-500 focus-visible:ring-orange-500/50"
                    aria-invalid={fieldState.invalid}
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

          </FieldGroup>

          <Button className="w-full bg-orange-500 text-white hover:bg-orange-600" type="submit">
            Sign In
          </Button>

        </form>

        <div className="text-center mt-4">
          <p>
            Not a member yet?{' '}
            <Link
              href="/sign-up"
              className="text-orange-500 hover:text-orange-400"
            >
              Sign up
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
