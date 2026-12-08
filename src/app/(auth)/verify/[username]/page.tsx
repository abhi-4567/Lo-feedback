'use client';

import { Button } from '@/components/ui/button';
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { toast } from '@/components/ui/toast';

import { ApiResponse } from '@/types/ApiResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from 'axios';
import { useParams, useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';
import { verifySchema } from '@/schemas/verifySchema';
import { Suspense } from 'react';

function VerifyAccount() {
  const router = useRouter();

  const params = useParams<{ username: string }>();

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      code: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof verifySchema>) => {
    try {
      const response = await axios.post<ApiResponse>(
        `/api/verify-code`,
        {
          username: params.username,
          code: data.code,
        }
      );

      toast.add({
        title: 'Success',
        description: response.data.message,
        type: 'success',
      });

      router.replace('/sign-in');

    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;

      toast.add({
        title: 'Verification Failed',
        description:
          axiosError.response?.data.message ??
          'An error occurred. Please try again.',
        type: 'error',
      });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-[#0b0908] via-[#552a12] to-[#f97316] bg-fixed text-white">
      <div className="w-full max-w-md p-8 space-y-8 bg-[#1a1816] text-white rounded-lg shadow-md">

        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6 text-orange-500">
            Verify Your Account
          </h1>

          <p className="mb-4">
            Enter the verification code sent to your email
          </p>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-6 text-white"
        >
          <FieldGroup>

            <Controller
              name="code"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Verification Code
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

          </FieldGroup>

          <Button type="submit" className="w-full bg-orange-500 text-white hover:bg-orange-600">
            Verify
          </Button>
        </form>

      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyAccount />
    </Suspense>
  );
}

