"use client";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { knowledgeBaseArticles } from "@/lib/data";

const faqsData = {
  es: [
      {
        question: "¿Cómo envío un nuevo ticket?",
        answer: "Puede enviar un nuevo ticket navegando a la página 'Tickets' y haciendo clic en el botón 'Nuevo Ticket'. Complete los campos requeridos y haga clic en 'Enviar'.",
      },
      {
        question: "¿Cuáles son las horas de soporte?",
        answer: "Nuestro equipo de soporte está disponible de 9 AM a 5 PM, de lunes a viernes. Las solicitudes urgentes fuera de este horario serán atendidas por nuestro equipo de guardia.",
      },
      {
        question: "¿Cómo puedo verificar el estado de mi ticket?",
        answer: "Puede ver el estado de todos sus tickets enviados en la página 'Tickets'. El estado se indicará con una insignia junto a cada ticket.",
      }
  ],
  en: [
    {
      question: "How do I submit a new ticket?",
      answer: "You can submit a new ticket by navigating to the 'Tickets' page and clicking the 'New Ticket' button. Fill out the required fields and click 'Submit'.",
    },
    {
      question: "What are the support hours?",
      answer: "Our support team is available from 9 AM to 5 PM, Monday through Friday. Urgent requests outside these hours will be handled by our on-call team.",
    },
    {
      question: "How can I check the status of my ticket?",
      answer: "You can view the status of all your submitted tickets on the 'Tickets' page. The status will be indicated by a badge next to each ticket.",
    }
  ]
}


export default function KnowledgeBasePage() {
  const { t, locale } = useTranslation();
  const faqs = faqsData[locale as keyof typeof faqsData] || faqsData.en;

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        {t('knowledge_base_faqs')}
      </h1>
      
      <Card>
        <CardHeader>
            <CardTitle>{t('faqs')}</CardTitle>
        </CardHeader>
        <CardContent>
        <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
            ))}
        </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>{t('documentation_articles')}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
            {knowledgeBaseArticles(locale).map((article) => (
                <Card key={article.id} id={article.id} className="pt-6">
                    <CardContent>
                        <h3 className="font-semibold">{article.title}</h3>
                        <p className="text-sm text-muted-foreground mt-2">{article.content}</p>
                    </CardContent>
                </Card>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
