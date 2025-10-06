
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/context/auth-context";
import { useTranslation } from "@/hooks/use-translation";
import { Ticket, Comment } from "@/lib/types";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Pen, Trash, Lock, Info } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const commentFormSchema = z.object({
  content: z.string().min(1, "field_is_required"),
  isInternal: z.boolean().default(false),
});

interface TicketCommentsProps {
  ticket: Ticket;
  onTicketUpdate: (ticket: Ticket) => void;
}

export function TicketComments({ ticket, onTicketUpdate }: TicketCommentsProps) {
  const { t, locale } = useTranslation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [editingComment, setEditingComment] = useState<Comment | null>(null);
  const isTicketClosed = ticket.status === 'closed';

  const form = useForm<z.infer<typeof commentFormSchema>>({
    resolver: zodResolver(commentFormSchema),
    defaultValues: {
      content: "",
      isInternal: false,
    },
  });

  const onSubmit = (values: z.infer<typeof commentFormSchema>) => {
    if (!user || isTicketClosed) return;

    const newComment: Comment = {
      id: `CMT-${Date.now()}`,
      author: user,
      content: values.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isInternal: values.isInternal,
    };

    const updatedTicket: Ticket = {
      ...ticket,
      comments: [...(ticket.comments || []), newComment],
    };

    onTicketUpdate(updatedTicket);
    toast({ title: t('comment_posted') });
    form.reset({ content: "", isInternal: false });
  };
  
  const handleEditSubmit = (values: z.infer<typeof commentFormSchema>) => {
    if (!user || !editingComment || isTicketClosed) return;

    const updatedComment: Comment = {
        ...editingComment,
        content: values.content,
        isInternal: values.isInternal,
        updatedAt: new Date().toISOString(),
    };

    const updatedTicket: Ticket = {
        ...ticket,
        comments: ticket.comments?.map(c => c.id === editingComment.id ? updatedComment : c)
    }

    onTicketUpdate(updatedTicket);
    toast({ title: t('comment_updated') });
    setEditingComment(null);
    form.reset({ content: "", isInternal: false });
  };


  const handleDeleteComment = (commentId: string) => {
    if (isTicketClosed) return;
    const updatedTicket: Ticket = {
        ...ticket,
        comments: ticket.comments?.filter(c => c.id !== commentId)
    }
    onTicketUpdate(updatedTicket);
    toast({ title: t('comment_deleted') });
  }

  const startEditing = (comment: Comment) => {
    if (isTicketClosed) return;
    setEditingComment(comment);
    form.reset({
        content: comment.content,
        isInternal: comment.isInternal
    })
  }

  const cancelEditing = () => {
    setEditingComment(null);
    form.reset({ content: "", isInternal: false });
  }

  const canSeeInternalComments = user?.role === "admin" || user?.role === "specialist";
  const canMakeInternalComments = user?.role === "admin" || user?.role === "specialist";

  const visibleComments = ticket.comments?.filter(comment => 
    !comment.isInternal || canSeeInternalComments
  ) || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('comments')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          {visibleComments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-4">
              <Avatar>
                <AvatarImage src={comment.author.avatarUrl} />
                <AvatarFallback>
                  {comment.author.firstName.charAt(0)}
                  {comment.author.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{`${comment.author.firstName} ${comment.author.lastName}`.trim() || comment.author.email}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true, locale: locale === 'es' ? es : undefined })}
                    </span>
                    {comment.isInternal && (
                      <Badge variant="outline" className="text-amber-600 border-amber-600"><Lock className="w-3 h-3 mr-1" />{t('internal')}</Badge>
                    )}
                  </div>
                  {user?.id === comment.author.id && (
                    <div className="flex items-center space-x-1">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => startEditing(comment)} disabled={isTicketClosed}>
                        <Pen className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" disabled={isTicketClosed}>
                                <Trash className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>{t('confirm_deletion')}</AlertDialogTitle>
                                <AlertDialogDescription>{t('confirm_delete_comment')}</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteComment(comment.id)} className="bg-destructive hover:bg-destructive/90">{t('delete')}</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  )}
                </div>
                {editingComment?.id === comment.id ? (
                   <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleEditSubmit)} className="space-y-4 pt-2">
                            <FormField
                                control={form.control}
                                name="content"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormControl>
                                        <Textarea
                                        placeholder={t('add_your_comment')}
                                        {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            {canMakeInternalComments && (
                                <FormField
                                    control={form.control}
                                    name="isInternal"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                            <FormControl>
                                                <Switch checked={field.value} onCheckedChange={field.onChange} />
                                            </FormControl>
                                            <div className="space-y-1 leading-none">
                                                <Label htmlFor="isInternal">{t('internal_note')}</Label>
                                                <p className="text-xs text-muted-foreground">{t('internal_note_desc')}</p>
                                            </div>
                                        </FormItem>
                                    )}
                                />
                            )}
                            <div className="flex justify-end gap-2">
                                <Button type="button" variant="ghost" onClick={cancelEditing}>{t('cancel')}</Button>
                                <Button type="submit">{t('save_changes')}</Button>
                            </div>
                        </form>
                    </Form>
                ) : (
                    <p className={cn("text-sm text-muted-foreground pt-1", comment.isInternal && 'italic')}>{comment.content}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {isTicketClosed ? (
             <Alert variant="default" className="border-amber-500 text-amber-500">
                <Info className="h-4 w-4 text-amber-500" />
                <AlertTitle>{t('ticket_closed')}</AlertTitle>
                <AlertDescription>
                    {t('ticket_closed_no_comments')}
                </AlertDescription>
            </Alert>
        ) : !editingComment && (
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Textarea
                                placeholder={t('add_your_comment')}
                                {...field}
                                />
                            </FormControl>
                            <FormMessage>{form.formState.errors.content && t(form.formState.errors.content.message || '')}</FormMessage>
                            </FormItem>
                        )}
                    />
                    {canMakeInternalComments && (
                        <FormField
                            control={form.control}
                            name="isInternal"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                                    <FormControl>
                                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <Label htmlFor="isInternal">{t('internal_note')}</Label>
                                        <p className="text-xs text-muted-foreground">{t('internal_note_desc')}</p>
                                    </div>
                                </FormItem>
                            )}
                        />
                    )}
                    <div className="flex justify-end">
                    <Button type="submit">{t('post_comment')}</Button>
                    </div>
                </form>
            </Form>
        )}
      </CardContent>
    </Card>
  );
}
