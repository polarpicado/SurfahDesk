

"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/context/auth-context";
import { Pen, PlusCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { User, UserRole } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { hashPassword } from "@/lib/auth";

const userFormSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  email: z.string().email(),
  role: z.enum(["specialist", "client", "admin"]),
  avatarUrl: z.string().url().optional().or(z.literal('')),
  area: z.string().optional(),
  position: z.string().optional(),
  password: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine(data => {
    if (data.password && data.password.length > 0) {
        return data.password.length >= 6;
    }
    return true;
}, {
    message: "password_min_length",
    path: ["password"],
}).refine(data => data.password === data.confirmPassword, {
    message: "passwords_do_not_match",
    path: ["confirmPassword"],
});


function UserForm({ user, onFormSubmit }: { user?: User; onFormSubmit: (values: z.infer<typeof userFormSchema>, id?: string) => void; }) {
  const { t } = useTranslation();
  const form = useForm<z.infer<typeof userFormSchema>>({
    resolver: zodResolver(userFormSchema),
    defaultValues: user ? {
        ...user,
        avatarUrl: user.avatarUrl || '',
        password: '',
        confirmPassword: '',
    } : {
      firstName: "",
      lastName: "",
      email: "",
      role: "client",
      avatarUrl: "",
      area: "",
      position: "",
      password: "",
      confirmPassword: ""
    },
  });

  const onSubmit = (values: z.infer<typeof userFormSchema>) => {
    onFormSubmit(values, user?.id);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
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
            control={form.control}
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
        </div>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('email')}</FormLabel>
              <FormControl>
                <Input type="email" {...field} disabled={!!user} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
            control={form.control}
            name="avatarUrl"
            render={({ field }) => (
                <FormItem>
                <FormLabel>{t('photo_url')}</FormLabel>
                <FormControl>
                    <Input {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('role')}</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder={t('select_role')} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="client">{t('client')}</SelectItem>
                  <SelectItem value="specialist">{t('specialist')}</SelectItem>
                  <SelectItem value="admin">{t('admin')}</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {user && (
            <div className="space-y-4 pt-4 border-t">
                <p className="text-sm font-medium text-muted-foreground">{t('change_password')}</p>
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{t('new_password')}</FormLabel>
                        <FormControl>
                            <Input type="password" {...field} placeholder={t('leave_blank_to_keep')} />
                        </FormControl>
                        <FormMessage>
                            {form.formState.errors.password && t(form.formState.errors.password.message || '')}
                        </FormMessage>
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{t('confirm_new_password')}</FormLabel>
                        <FormControl>
                            <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage>
                            {form.formState.errors.confirmPassword && t(form.formState.errors.confirmPassword.message || '')}
                        </FormMessage>
                        </FormItem>
                    )}
                />
            </div>
        )}

        <Button type="submit" className="w-full">{user ? t('save_changes') : t('create_user')}</Button>
      </form>
    </Form>
  )
}

export default function UsersPage() {
  const { t } = useTranslation();
  const { user: currentUser, users, addUser, updateUser } = useAuth();
  const [isNewUserDialogOpen, setNewUserDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const { toast } = useToast();

  function handleNewUserSubmit(values: z.infer<typeof userFormSchema>) {
    const newUser: User = {
      id: `USR-${String(users.length + 1).padStart(3, '0')}`,
      email: values.email,
      firstName: values.firstName || "",
      lastName: values.lastName || "",
      role: values.role as UserRole,
      avatarUrl: values.avatarUrl || `https://picsum.photos/seed/${values.email}/40/40`,
      area: values.area || "",
      position: values.position || "",
      mustChangePassword: true,
      password: hashPassword("contra"), // Default password for new users
    };

    addUser(newUser);

    toast({
      title: "Usuario Creado",
      description: `El usuario ${newUser.firstName || newUser.email} ha sido creado.`,
    });

    setNewUserDialogOpen(false);
  }

  function handleEditUserSubmit(values: z.infer<typeof userFormSchema>, id?: string) {
    const userToUpdate = users.find(u => u.id === id);
    if (!userToUpdate) return;

    // Rule: There must be at least one admin
    const adminCount = users.filter(u => u.role === 'admin').length;
    const isLastAdmin = userToUpdate.role === 'admin' && adminCount === 1;
    const isChangingToNonAdmin = values.role !== 'admin';

    if (isLastAdmin && isChangingToNonAdmin) {
      toast({
        variant: "destructive",
        title: "No se puede cambiar el rol",
        description: "Debe haber al menos un administrador en el sistema.",
      });
      return;
    }

    const updatedUser: User = {
        ...userToUpdate,
        ...values,
        avatarUrl: values.avatarUrl || userToUpdate.avatarUrl,
        password: values.password ? hashPassword(values.password) : userToUpdate.password,
    };

    updateUser(updatedUser);

    toast({
      title: "Usuario Actualizado",
      description: `El usuario ${updatedUser.firstName || updatedUser.email} ha sido actualizado.`,
    });

    setEditingUser(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('user_management')}
        </h1>
        {currentUser?.role === 'admin' && (
          <Dialog open={isNewUserDialogOpen} onOpenChange={setNewUserDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <PlusCircle className="mr-2 h-4 w-4" />
                {t('new_user')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('create_new_user')}</DialogTitle>
              </DialogHeader>
              <UserForm onFormSubmit={handleNewUserSubmit} />
            </DialogContent>
          </Dialog>
        )}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t('all_users')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={user.avatarUrl} />
                    <AvatarFallback>
                      {user.firstName ? user.firstName.charAt(0) : user.email.charAt(0)}
                      {user.lastName ? user.lastName.charAt(0) : ''}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{`${user.firstName} ${user.lastName}`.trim() || user.email}</p>
                    <p className="text-sm text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>{t(user.role)}</Badge>
                    {currentUser?.role === 'admin' && (
                        <Button variant="ghost" size="icon" onClick={() => setEditingUser(user)}>
                            <Pen className="h-4 w-4" />
                        </Button>
                    )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

        <Dialog open={!!editingUser} onOpenChange={(isOpen) => !isOpen && setEditingUser(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t('edit_user')}</DialogTitle>
                </DialogHeader>
                {editingUser && <UserForm user={editingUser} onFormSubmit={handleEditUserSubmit} />}
            </DialogContent>
        </Dialog>

    </div>
  );
}

    

    