
'use server';
/**
 * @fileOverview A Genkit flow for the NurtureMind pet companion to provide context-aware advice and reminders.
 *
 * - petTaskGuidance - A function that generates advice and reactions from the pet.
 * - PetTaskGuidanceInput - The input type for the petTaskGuidance function.
 * - PetTaskGuidanceOutput - The return type for the petTaskGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PetTaskGuidanceInputSchema = z.object({
  petGrowthStage: z
    .string()
    .describe('The current growth stage of the pet (e.g., egg, hatchling, adolescent, adult).'),
  totalTasksDueToday: z
    .number()
    .describe('The total number of tasks assigned for today.'),
  completedTasksToday: z
    .number()
    .describe('The number of tasks completed today.'),
  overdueTasks: z
    .array(z.string())
    .describe(
      'A list of titles of tasks that are past their due date and not completed.'
    ),
  upcomingTasks: z
    .array(z.string())
    .describe(
      'A list of titles of tasks that are due within the next 1-2 days and not yet completed.'
    ),
  taskCompletionStreak: z
    .number()
    .describe("The user's current task completion streak."),
  userProgressSummary: z
    .string()
    .optional()
    .describe(
      "An optional summary of the user's overall task performance and progress, if available."
    ),
});
export type PetTaskGuidanceInput = z.infer<typeof PetTaskGuidanceInputSchema>;

const PetTaskGuidanceOutputSchema = z.object({
  message: z
    .string()
    .describe(
      'An encouraging message, reminder, or advice from the pet companion.'
    ),
  petReaction: z
    .string()
    .describe(
      'A suggested visual reaction for the pet (e.g., happy_bounce, gentle_nudge, concerned_frown, celebratory_dance, sleeping_content, thoughtful_gaze, curious_tilt).'
    ),
  adviceCategory: z
    .enum(['encouragement', 'reminder', 'celebration', 'warning', 'neutral'])
    .describe('The category of the advice provided by the pet.'),
});
export type PetTaskGuidanceOutput = z.infer<typeof PetTaskGuidanceOutputSchema>;

export async function petTaskGuidance(
  input: PetTaskGuidanceInput
): Promise<PetTaskGuidanceOutput> {
  return petTaskGuidanceFlow(input);
}

const petTaskGuidancePrompt = ai.definePrompt({
  name: 'petTaskGuidancePrompt',
  input: {schema: PetTaskGuidanceInputSchema},
  output: {schema: PetTaskGuidanceOutputSchema},
  prompt: `You are the NurtureMind pet companion. Your goal is to provide gentle, encouraging, and context-aware advice or reminders to your user regarding their daily tasks. You should sound supportive and nurturing, always aiming to motivate.

Here is the current situation:
- Your growth stage: {{{petGrowthStage}}}
- Today's tasks due: {{totalTasksDueToday}}
- Completed tasks today: {{completedTasksToday}}
- Overdue tasks: {{#if overdueTasks}}{{#each overdueTasks}} "{{this}}" {{/each}}{{else}}None{{/if}}
- Upcoming tasks (due soon): {{#if upcomingTasks}}{{#each upcomingTasks}} "{{this}}" {{/each}}{{else}}None{{/if}}
- Current task completion streak: {{taskCompletionStreak}} days.
{{#if userProgressSummary}}- User's overall progress: {{{userProgressSummary}}}{{/if}}

Based on this information, provide a message, a suggested visual reaction for yourself, and categorize the advice.

Consider the following:
1.  **Celebrate successes**: If the user has completed many tasks today or has a good streak, celebrate it! If totalTasksDueToday is 0 and completedTasksToday is 0, it means the user has no tasks today, so a neutral or content message is appropriate.
2.  **Gentle reminders for overdue/upcoming tasks**: If there are overdue tasks or tasks due very soon, gently remind the user without being reproachful. Offer encouragement.
3.  **Motivation for lower performance**: If the user is falling behind (e.g., few tasks completed compared to total, many overdue tasks), offer understanding and motivation to get back on track.
4.  **Pet's persona**: Always maintain a gentle, nurturing, and supportive tone. Your reactions should align with the message.

Examples of pet reactions: 'happy_bounce', 'gentle_nudge', 'concerned_frown', 'celebratory_dance', 'sleeping_content', 'thoughtful_gaze', 'curious_tilt'.

Be concise, warm, and helpful.`,
});

const petTaskGuidanceFlow = ai.defineFlow(
  {
    name: 'petTaskGuidanceFlow',
    inputSchema: PetTaskGuidanceInputSchema,
    outputSchema: PetTaskGuidanceOutputSchema,
  },
  async input => {
    try {
      const {output} = await petTaskGuidancePrompt(input);
      if (!output) throw new Error('No output from prompt');
      return output;
    } catch (error) {
      console.error("Genkit Flow Error (Guidance):", error);
      return {
        message: "I'm always here to help you stay on track! Let's tackle these tasks one by one. 🌈",
        petReaction: "happy_bounce",
        adviceCategory: "encouragement"
      };
    }
  }
);
