// This file implements the ChatbotAssistance flow, providing KSRCE-specific assistance to faculty members.

'use server';

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'genkit';

const ChatbotAssistanceInputSchema = z.object({
  query: z.string().describe('The query from the user about KSRCE or the hall booking process.'),
});
export type ChatbotAssistanceInput = z.infer<typeof ChatbotAssistanceInputSchema>;

const ChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The response from the AI chatbot.'),
});
export type ChatbotAssistanceOutput = z.infer<typeof ChatbotAssistanceOutputSchema>;

export async function chatbotAssistance(input: ChatbotAssistanceInput): Promise<ChatbotAssistanceOutput> {
  return chatbotAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotAssistancePrompt',
  input: {schema: ChatbotAssistanceInputSchema},
  output: {schema: ChatbotAssistanceOutputSchema},
  model: googleAI('gemini-1.5-flash-latest'),
  prompt: `You are a helpful AI chatbot designed to assist faculty members at KSRCE (KSR College of Engineering) with questions about the hall booking process and KSRCE-specific information.

  Use the following information to answer the user's query:
  - KSRCE has 16 halls: Platinum, Hemavathi, Pearl, Sapphire, Edison, Mount Everest, Diamond, Emerald, Dharmavathi, Citrine, Dhenuka, Darbar, Spinel, Ruby, Display, MBA Seminar Hall
  - Faculty can book halls with event details
  - There are three time slots: Full Day (FD), Forenoon (FN), Afternoon (AN)

  User Query: {{{query}}}
  `,
});

const chatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'chatbotAssistanceFlow',
    inputSchema: ChatbotAssistanceInputSchema,
    outputSchema: ChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);