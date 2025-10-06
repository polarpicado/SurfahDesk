
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
  FormDescription,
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
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";
import { useToast } from "@/hooks/use-toast";
import { ticketCategories } from "@/lib/data";
import { Ticket } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useTicket } from "@/context/ticket-context";

const formSchema = z.object({
  title: z.string().min(1, "field_is_required"),
  type: z.enum(["Requerimiento", "Incidente"]),
  category: z.string().min(1, "field_is_required"),
  subcategory: z.string().min(1, "field_is_required"),
  clientId: z.string().min(1, "field_is_required"),
  assigneeId: z.string().min(1, "field_is_required"),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  description: z.string(),
});

export function TicketForm({ ticket }: { ticket?: Ticket }) {
  const { t } = useTranslation();
  const { user, users } = useAuth();
  const { toast } = useToast();
  const router = useRouter();
  const { addTicket, tickets } = useTicket();

  const specialists = users.filter((u) => u.role === "specialist");
  const allUsers = users;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: ticket?.title || "",
      type: ticket?.type || "Requerimiento",
      category: ticket?.category || "",
      subcategory: ticket?.subcategory || "",
      clientId: ticket?.requester.id || user?.id || "", // Default to current user for new tickets
      assigneeId: ticket?.assignee?.id || "",
      priority: ticket?.priority || "low",
      description: ticket?.description || "",
    },
  });

  const ticketType = form.watch("type");
  const selectedCategory = form.watch("category");

  const categories = ticketType ? Object.keys(ticketCategories[ticketType]) : [];
  const subcategories = (ticketType && selectedCategory && ticketCategories[ticketType][selectedCategory]) ? ticketCategories[ticketType][selectedCategory] : [];

  useEffect(() => {
    form.resetField("category");
    form.resetField("subcategory");
  }, [ticketType, form]);

  useEffect(() => {
    form.resetField("subcategory");
  }, [selectedCategory, form]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) return;

    const ticketCounter = tickets.length + 1;
    const ticketId = 
        values.type === 'Requerimiento' 
        ? `RQ-${String(ticketCounter).padStart(6, '0')}`
        : `INC-${String(ticketCounter).padStart(6, '0')}`;

    const newTicket: Ticket = {
        id: ticketId,
        title: values.title,
        description: values.description,
        status: "new",
        priority: values.priority,
        type: values.type,
        category: values.category,
        subcategory: values.subcategory,
        requester: user,
        assignee: specialists.find(s => s.id === values.assigneeId),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    addTicket(newTicket);

    toast({
      title: "Ticket Creado",
      description: "El ticket ha sido creado exitosamente.",
    });
    
    router.push('/tickets');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('new_ticket')}</CardTitle>
        <CardDescription>{t('new_ticket_desc')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('title')}</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage>{form.formState.errors.title && t(form.formState.errors.title.message || '')}</FormMessage>
                </FormItem>
              )}
            />
            
            <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('ticket_type')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_ticket_type')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Requerimiento">{t('requirement')}</SelectItem>
                        <SelectItem value="Incidente">{t('incident')}</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('category')}</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} disabled={!ticketType}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_category')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((cat) => (
                           <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage>{form.formState.errors.category && t(form.formState.errors.category.message || '')}</FormMessage>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="subcategory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('subcategory')}</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value} disabled={!selectedCategory}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder={t('select_subcategory')} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {subcategories.map((subcat) => (
                           <SelectItem key={subcat} value={subcat}>{subcat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage>{form.formState.errors.subcategory && t(form.formState.errors.subcategory.message || '')}</FormMessage>
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormItem>
                  <FormLabel>{t('requester')}</FormLabel>
                  <Input value={user ? `${user.firstName} ${user.lastName}`.trim() || user.email : ''} readOnly disabled />
                  <FormDescription>{t('requester_auto_filled')}</FormDescription>
                </FormItem>
                <FormField
                    control={form.control}
                    name="clientId"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('client')}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder={t('select_client')} />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {allUsers.map(c => (
                                <SelectItem key={c.id} value={c.id}>{`${c.firstName} ${c.lastName}`.trim() || c.email}</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage>{form.formState.errors.clientId && t(form.formState.errors.clientId.message || '')}</FormMessage>
                    </FormItem>
                    )}
                />
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormItem>
                    <FormLabel>{t('company')}</FormLabel>
                    <Input value="SurfahDesk" readOnly disabled />
                </FormItem>
                <FormItem>
                    <FormLabel>{t('status')}</FormLabel>
                    <Input value={t('new')} readOnly disabled />
                </FormItem>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="assigneeId"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('assignee')}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder={t('select_assignee')} />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {specialists.map(s => (
                                <SelectItem key={s.id} value={s.id}>{`${s.firstName} ${s.lastName}`.trim() || s.email}</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage>{form.formState.errors.assigneeId && t(form.formState.errors.assigneeId.message || '')}</FormMessage>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('priority')}</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder={t('select_priority')} />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="low">{t('low')}</SelectItem>
                            <SelectItem value="medium">{t('medium')}</SelectItem>
                            <SelectItem value="high">{t('high')}</SelectItem>
                            <SelectItem value="urgent">{t('urgent')}</SelectItem>
                        </SelectContent>
                        </Select>
                    </FormItem>
                    )}
                />
             </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('description')}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={t('description_placeholder')}
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit">{t('create_ticket')}</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
