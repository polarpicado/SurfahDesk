
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import { Alert, AlertDescription } from "./ui/alert";
import { useTranslation } from "@/hooks/use-translation";

const formSchema = z.object({
  email: z.string().email({ message: "invalid_email_format" }),
  password: z.string().min(1, { message: "field_is_required" }),
});

export function LoginForm() {
  const { login } = useAuth();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const loginResult = login(values.email, values.password);
    if (loginResult !== 'success') {
        const messageKey = loginResult === 'user-not-found' ? 'user_not_found' : 'invalid_password';
        form.setError("root", { message: t(messageKey) });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {form.formState.errors.root && (
            <Alert variant="destructive">
                <AlertDescription>{form.formState.errors.root.message}</AlertDescription>
            </Alert>
        )}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email')}</FormLabel>
              <FormControl>
                <Input placeholder="admin@surfahdesk.com" {...field} />
              </FormControl>
              <FormMessage>{form.formState.errors.email && t(form.formState.errors.email.message || '')}</FormMessage>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('password')}</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage>{form.formState.errors.password && t(form.formState.errors.password.message || '')}</FormMessage>
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          {t('login')}
        </Button>
      </form>
    </Form>
  );
}
