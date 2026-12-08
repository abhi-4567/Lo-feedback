
'use client';

import { Suspense } from 'react';
import { useState } from 'react';
import axios, { AxiosError } from 'axios';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Loader2 } from 'lucide-react';
import { useCompletion } from '@ai-sdk/react';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CardHeader, CardContent, Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useParams } from 'next/navigation';

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';

import { toast } from '@/components/ui/toast';

import Link from 'next/link';
import { ApiResponse } from '@/types/ApiResponse';
import { messageSchema } from '@/schemas/messageSchema';

const specialChar = '||';

const parseStringMessages = (messageString: string): string[] => {
  return messageString.split(specialChar);
};

const initialMessageString =
  "What's your favorite movie?||Do you have any pets?||What's your dream job?";

interface SendMessageProps {
  username: string;
}

function SendMessageContent() {

  const params = useParams<{ username: string }>();
  const username = params.username;

  const {
    complete,
    completion,
    isLoading: isSuggestLoading,
    error,
  } = useCompletion({
    api: '/api/suggest-messages',
    initialCompletion: initialMessageString,
    streamProtocol: 'text',
  });

  const form = useForm<z.infer<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      content: '',
    },
  });

  const messageContent = form.watch('content');

  const [isLoading, setIsLoading] = useState(false);

  const handleMessageClick = (message: string) => {
    form.setValue('content', message, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const onSubmit = async (data: z.infer<typeof messageSchema>) => {
    setIsLoading(true);

    try {
      const response = await axios.post<ApiResponse>(
        '/api/send-message',
        {
          ...data,
          username,
        }
      );

      toast.add({
        title: response.data.message,
        type: 'success',
      });

      form.reset({ content: '' });

    } catch (error) {
      const axiosError = error as AxiosError<ApiResponse>;

      toast.add({
        title: 'Error',
        description:
          axiosError.response?.data.message ?? 'Failed to send message',
        type: 'error',
      });

    } finally {
      setIsLoading(false);
    }
  };

  const fetchSuggestedMessages = async () => {
    try {
      await complete('');
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  return (
    <div className="container mx-auto my-8 p-6 bg-[#1a1816] text-white rounded max-w-4xl">

      <h1 className="text-4xl font-bold mb-6 text-orange-500 text-center">
        Public Profile Link
      </h1>

      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <FieldGroup>

          <Controller
            name="content"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>

                <FieldLabel htmlFor={field.name}>
                  Send Anonymous Message to @{username}
                </FieldLabel>

                <Textarea
                  {...field}
                  id={field.name}
                  placeholder="Write your anonymous message here"
                  className="resize-none border-orange-500 focus-visible:border-orange-500 focus-visible:ring-orange-500/50"
                  aria-invalid={fieldState.invalid}
                />

                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}

              </Field>
            )}
          />

        </FieldGroup>

        <div className="flex justify-center">
          <Button
            type="submit"
            className="bg-orange-500 text-white hover:bg-orange-600"
            disabled={isLoading || !messageContent?.trim()}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              'Send It'
            )}
          </Button>
        </div>
      </form>

      <div className="space-y-4 my-8">

        <div className="space-y-2">
          <Button
            onClick={fetchSuggestedMessages}
            className="my-4 bg-orange-500 text-white hover:bg-orange-600"
            disabled={isSuggestLoading}
          >
            {isSuggestLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              'Suggest Messages'
            )}
          </Button>

          <p>Click on any message below to select it.</p>
        </div>

        <Card className="border border-orange-500 bg-[#1a1816]">
          <CardHeader className="text-white">
            <h3 className="text-xl font-semibold">Messages</h3>
          </CardHeader>

          <CardContent className="flex flex-col space-y-4">

            {error ? (
              <p className="text-red-500">{error.message}</p>
            ) : (
              parseStringMessages(completion).map((message, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="mb-2 border border-orange-500 bg-[#1a1816] text-white hover:bg-[#1a1816] hover:text-white"
                  onClick={() => handleMessageClick(message)}
                >
                  {message}
                </Button>
              ))
            )}

          </CardContent>
        </Card>
      </div>

      <Separator className="my-6" />

      <div className="text-center">
        <div className="mb-4">Get Your Message Board</div>

        <Link href="/sign-up">
          <Button className="bg-orange-500 text-white hover:bg-orange-600">Create Your Account</Button>
        </Link>
      </div>

    </div>
  );
}

export default function SendMessage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SendMessageContent />
    </Suspense>
  );
}
