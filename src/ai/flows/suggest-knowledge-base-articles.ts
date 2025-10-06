'use server';

/**
 * @fileOverview Suggests relevant knowledge base articles based on the incident description.
 *
 * - suggestKnowledgeBaseArticles - A function that suggests knowledge base articles.
 * - SuggestKnowledgeBaseArticlesInput - The input type for the suggestKnowledgeBaseArticles function.
 * - SuggestKnowledgeBaseArticlesOutput - The return type for the suggestKnowledgeBaseArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestKnowledgeBaseArticlesInputSchema = z.object({
  incidentDescription: z
    .string()
    .describe('The description of the incident reported by the user.'),
  knowledgeBaseArticles: z.array(z.string()).describe('List of existing knowledge base articles.'),
});
export type SuggestKnowledgeBaseArticlesInput = z.infer<
  typeof SuggestKnowledgeBaseArticlesInputSchema
>;

const SuggestKnowledgeBaseArticlesOutputSchema = z.object({
  suggestedArticles: z
    .array(z.string())
    .describe(
      'A list of knowledge base articles deemed relevant to the incident description.'
    ),
});
export type SuggestKnowledgeBaseArticlesOutput = z.infer<
  typeof SuggestKnowledgeBaseArticlesOutputSchema
>;

export async function suggestKnowledgeBaseArticles(
  input: SuggestKnowledgeBaseArticlesInput
): Promise<SuggestKnowledgeBaseArticlesOutput> {
  return suggestKnowledgeBaseArticlesFlow(input);
}

const suggestKnowledgeBaseArticlesPrompt = ai.definePrompt({
  name: 'suggestKnowledgeBaseArticlesPrompt',
  input: {
    schema: SuggestKnowledgeBaseArticlesInputSchema,
  },
  output: {
    schema: SuggestKnowledgeBaseArticlesOutputSchema,
  },
  prompt: `You are an AI assistant helping specialists resolve tickets faster by suggesting relevant knowledge base articles.

Given the following incident description:

{{incidentDescription}}

And the following list of knowledge base articles:

{{#each knowledgeBaseArticles}}
- {{{this}}}
{{/each}}

Suggest the knowledge base articles that are most relevant to the incident description.
Return only the articles that are relevant. Do not include any articles that are not relevant.
`, // Added Handlebars each helper
});

const suggestKnowledgeBaseArticlesFlow = ai.defineFlow(
  {
    name: 'suggestKnowledgeBaseArticlesFlow',
    inputSchema: SuggestKnowledgeBaseArticlesInputSchema,
    outputSchema: SuggestKnowledgeBaseArticlesOutputSchema,
  },
  async input => {
    const {output} = await suggestKnowledgeBaseArticlesPrompt(input);
    return output!;
  }
);
