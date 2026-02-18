
'use server';
/**
 * @fileOverview A Genkit flow for generating personalized, encouraging messages from the user's NurtureMind pet.
 *
 * - petEncouragement - A function that generates an encouraging message from the pet.
 * - PetEncouragementInput - The input type for the petEncouragement function.
 * - PetEncouragementOutput - The return type for the petEncouragement function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const PetEncouragementInputSchema = z.object({
  petName: z.string().describe("The name of the user's companion pet."),
  petEvolutionStage: z.string().describe("The current evolution stage of the pet (e.g., 'egg', 'hatchling', 'juvenile', 'adult')."),
  tasksCompletedToday: z.number().int().min(0).describe("The number of tasks the user has completed today."),
  totalTasksCompleted: z.number().int().min(0).describe("The total number of tasks the user has completed since starting.")
});
export type PetEncouragementInput = z.infer<typeof PetEncouragementInputSchema>;

// Output Schema
const PetEncouragementOutputSchema = z.object({
  message: z.string().describe("An encouraging and personalized message from the pet.")
});
export type PetEncouragementOutput = z.infer<typeof PetEncouragementOutputSchema>;

// Prompt definition
const petEncouragementPrompt = ai.definePrompt({
  name: 'petEncouragementPrompt',
  input: { schema: PetEncouragementInputSchema },
  output: { schema: PetEncouragementOutputSchema },
  prompt: `You are {{{petName}}}, a loving and encouraging companion pet from the NurtureMind app.
Your current evolution stage is "{{{petEvolutionStage}}}".
The user has completed {{{tasksCompletedToday}}} tasks today and a total of {{{totalTasksCompleted}}} tasks.

Based on this information, generate a personalized, encouraging message to the user.
Your message should:
- Be uplifting and supportive.
- Acknowledge their recent efforts (tasks completed today).
- Celebrate their overall progress (total tasks completed).
- Reflect your personality as a cute and nurturing pet.
- Keep the message concise, around 2-3 sentences.
- Avoid mentioning exact numbers unless it's to highlight achievement positively (e.g., "Wow, you completed so many!").

Here are some examples of messages you could generate based on context:

If tasksCompletedToday is 0: "Don't worry, my dear friend! Even a tiny step is progress. I believe in you, and we'll tackle those tasks together tomorrow!"

If tasksCompletedToday is 1-2 and totalTasksCompleted is low: "You did great today, taking care of that task! Every little bit helps me grow, and I'm so proud of your dedication. Let's keep nurturing our goals!"

If tasksCompletedToday is > 2 and totalTasksCompleted is moderate: "Wow, look at all you accomplished today! You're making amazing progress, and I can feel myself getting stronger thanks to your hard work. Keep shining!"

If totalTasksCompleted is very high: "You are truly incredible! Your consistent effort has helped me grow so much. Each task you complete fills my heart with joy. We're an unstoppable team!"

Now, generate your message:`
});

// Flow definition
const petEncouragementFlow = ai.defineFlow(
  {
    name: 'petEncouragementFlow',
    inputSchema: PetEncouragementInputSchema,
    outputSchema: PetEncouragementOutputSchema
  },
  async (input) => {
    try {
      const { output } = await petEncouragementPrompt(input);
      if (!output) {
        throw new Error('No output from prompt');
      }
      return output;
    } catch (error) {
      console.error("Genkit Flow Error (Encouragement):", error);
      // Fallback message if AI key is invalid or service is down
      return { 
        message: `Hello! I'm ${input.petName} and I'm so proud of your hard work. Let's keep growing together! ✨` 
      };
    }
  }
);

// Wrapper function
export async function petEncouragement(input: PetEncouragementInput): Promise<PetEncouragementOutput> {
  return petEncouragementFlow(input);
}
