

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";
import { useToast } from "@/hooks/use-toast";
import { Pen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";


const profileFormSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  area: z.string().optional(),
  position: z.string().optional(),
});

const passwordFormSchema = z.object({
    currentPassword: z.string().min(1, { message: "field_is_required" }),
    newPassword: z.string().min(6, { message: "password_min_length" }),
    confirmPassword: z.string().min(6, { message: "password_min_length" }),
}).refine(data => data.newPassword === data.confirmPassword, {
    message: "passwords_do_not_match",
    path: ["confirmPassword"],
});

const roleEmojis: { [key: string]: string } = {
    admin: '👑',
    specialist: '🛠️',
    client: '👤'
};

const areas = ["IT", "Soporte", "Ventas", "Marketing", "Recursos Humanos", "Finanzas"];

function ProfileDetailRow({ label, value, onEdit }: { label: string; value: string | undefined; onEdit?: () => void; }) {
    const { t } = useTranslation();
    return (
        <div className="flex items-center justify-between py-3">
            <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <div className="text-md font-medium">{value || `<${t('unassigned')}>`}</div>
            </div>
            {onEdit && (
                 <Button variant="ghost" size="icon" onClick={onEdit}>
                    <Pen className="h-4 w-4" />
                </Button>
            )}
        </div>
    );
}

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isProfileDialogOpen, setProfileDialogOpen] = useState(false);

  const profileForm = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      area: user?.area || "",
      position: user?.position || "",
    },
  });

  const passwordForm = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    }
  });

  function onProfileSubmit(values: z.infer<typeof profileFormSchema>) {
    if (user) {
        const updatedUser = { ...user, ...values };
        updateUser(updatedUser);
        toast({
          title: t('profile_updated_successfully'),
        });
        setProfileDialogOpen(false);
    }
  }

  function onPasswordSubmit(values: z.infer<typeof passwordFormSchema>) {
    if (values.currentPassword !== 'contra') {
        passwordForm.setError("currentPassword", { message: t('incorrect_current_password') });
        return;
    }
    // In a real app, we'd also update the password hash on the backend.
    // For this simulation, we just update the local user state.
    if (user) {
        updateUser({ ...user, mustChangePassword: false });
    }
    passwordForm.reset();
    toast({
        title: t('password_updated_successfully'),
    })
  }

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-8">
      {user.mustChangePassword && (
        <Alert>
          <Terminal className="h-4 w-4" />
          <AlertTitle>¡Bienvenido! Por favor, cambie su contraseña</AlertTitle>
          <AlertDescription>
            Por su seguridad, es necesario que establezca una nueva contraseña antes de continuar.
          </AlertDescription>
        </Alert>
      )}
      <div className="space-y-6">
        <Dialog open={isProfileDialogOpen} onOpenChange={setProfileDialogOpen}>
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{t('edit_profile')}</CardTitle>
                            <CardDescription>{t('edit_profile_desc')}</CardDescription>
                        </div>
                         <DialogTrigger asChild>
                            <Button variant="outline" size="icon" disabled={user.mustChangePassword}>
                                <Pen className="h-4 w-4" />
                            </Button>
                        </DialogTrigger>
                    </div>
                </CardHeader>
                <CardContent className="divide-y">
                   <ProfileDetailRow label={t('first_name')} value={user.firstName} />
                   <ProfileDetailRow label={t('last_name')} value={user.lastName} />
                   <ProfileDetailRow label={t('area')} value={user.area} />
                   <ProfileDetailRow label={t('position')} value={user.position} />
                   <div className="flex items-center justify-between py-3">
                        <div>
                            <p className="text-sm text-muted-foreground">{t('role')}</p>
                            <div className="text-md font-medium flex items-center gap-2">
                                {roleEmojis[user.role]}
                                <Badge variant="secondary">{t(user.role)}</Badge>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('edit_profile')}</DialogTitle>
                </DialogHeader>
                <Form {...profileForm}>
                <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        <FormField
                        control={profileForm.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('first_name')}</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={profileForm.control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('last_name')}</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                            control={profileForm.control}
                            name="area"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{t('area')}</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder={t('select_area')} />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {areas.map(area => (
                                                <SelectItem key={area} value={area}>{area}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                        control={profileForm.control}
                        name="position"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('position')}</FormLabel>
                            <FormControl>
                                <Input {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                    <Button type="submit">{t('save')}</Button>
                </form>
                </Form>
            </DialogContent>
        </Dialog>

        <Card className="border-destructive">
          <CardHeader>
            <CardTitle>{t('change_password')}</CardTitle>
            <CardDescription>{t('change_password_desc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...passwordForm}>
              <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <FormField
                        control={passwordForm.control}
                        name="currentPassword"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('current_password')}</FormLabel>
                            <FormControl>
                                <Input type="password" {...field} />
                            </FormControl>
                             <FormMessage>
                                {passwordForm.formState.errors.currentPassword && t(passwordForm.formState.errors.currentPassword.message || '')}
                            </FormMessage>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={passwordForm.control}
                        name="newPassword"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('new_password')}</FormLabel>
                            <FormControl>
                                <Input type="password" {...field} />
                            </FormControl>
                            <FormMessage>
                                {passwordForm.formState.errors.newPassword && t(passwordForm.formState.errors.newPassword.message || '')}
                            </FormMessage>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={passwordForm.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>{t('confirm_new_password')}</FormLabel>
                            <FormControl>
                                <Input type="password" {...field} />
                            </FormControl>
                            <FormMessage>
                                {passwordForm.formState.errors.confirmPassword && t(passwordForm.formState.errors.confirmPassword.message || '')}
                            </FormMessage>
                            </FormItem>
                        )}
                    />
                </div>
                <Button type="submit">{t('change_password')}</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    