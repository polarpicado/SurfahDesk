import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { knowledgeBaseArticles } from "@/lib/data";

const faqs = [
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

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Knowledge Base & FAQs
      </h1>
      
      <Card>
        <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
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
            <CardTitle>Documentation Articles</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
            {knowledgeBaseArticles.map((article) => (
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
