'use server';

/**
 * @fileOverview This file defines a Genkit flow to refine dish descriptions using AI, allowing for stylistic and thematic adjustments.
 *
 * It includes:
 * - `refineDishDescriptions`: The main function to call for refining dish descriptions.
 * - `RefineDishDescriptionsInput`: The input type for the `refineDishDescriptions` function.
 * - `RefineDishDescriptionsOutput`: The output type for the `refineDishDescriptions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineDishDescriptionsInputSchema = z.object({
  menuItemName: z.string().describe('The name of the menu item.'),
  existingDescription: z.string().describe('The current description of the menu item.'),
  styleGuide: z.string().optional().describe('Optional: Style guide for the refined description (e.g., \"descriptive\", \"humorous\", \"elegant\").'),
  targetAudience: z.string().optional().describe('Optional: Describe your target audience.'),
  additionalInstructions: z.string().optional().describe('Optional: Any specific instructions for refining the description.'),
});
export type RefineDishDescriptionsInput = z.infer<
  typeof RefineDishDescriptionsInputSchema
>;

const RefineDishDescriptionsOutputSchema = z.object({
  refinedDescription: z.string().describe('The AI-refined description of the menu item.'),
});
export type RefineDishDescriptionsOutput = z.infer<
  typeof RefineDishDescriptionsOutputSchema
>;

export async function refineDishDescriptions(
  input: RefineDishDescriptionsInput
): Promise<RefineDishDescriptionsOutput> {
  return refineDishDescriptionsFlow(input);
}

const refineDishDescriptionsPrompt = ai.definePrompt({
  name: 'refineDishDescriptionsPrompt',
  input: {schema: RefineDishDescriptionsInputSchema},
  output: {schema: RefineDishDescriptionsOutputSchema},
  prompt: `You are a marketing expert specializing in creating enticing menu item descriptions for restaurants. Your goal is to take an existing menu item description and refine it based on specific instructions, a style guide, and the target audience.

Here is the menu item name: {{menuItemName}}
Here is the existing description: {{existingDescription}}

{{~#if styleGuide}}Here is a style guide to adhere to: {{styleGuide}}{{/if}}
{{~#if targetAudience}}Here is information on the target audience: {{targetAudience}}{{/if}}
{{~#if additionalInstructions}}Here are additional instructions to follow: {{additionalInstructions}}{{/if}}

Refine the menu item description based on the above information. The refined description should be concise, accurate, and appealing. Focus on the key ingredients, flavors, and the overall dining experience.
`,
});

const refineDishDescriptionsFlow = ai.defineFlow(
  {
    name: 'refineDishDescriptionsFlow',
    inputSchema: RefineDishDescriptionsInputSchema,
    outputSchema: RefineDishDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await refineDishDescriptionsPrompt(input);
    return output!;
  }
);
