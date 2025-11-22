'use server';

/**
 * @fileOverview This file defines a Genkit flow to improve menu item descriptions using AI.
 *
 * It includes:
 * - `improveMenuItemDescriptions`: The main function to call for improving menu item descriptions.
 * - `ImproveMenuItemDescriptionsInput`: The input type for the `improveMenuItemDescriptions` function.
 * - `ImproveMenuItemDescriptionsOutput`: The output type for the `improveMenuItemDescriptions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveMenuItemDescriptionsInputSchema = z.object({
  menuItemName: z.string().describe('The name of the menu item.'),
  existingDescription: z.string().describe('The current description of the menu item.'),
  styleGuide: z.string().optional().describe('Optional: Style guide for the improved description (e.g., "descriptive", "humorous", "elegant").'),
  targetAudience: z.string().optional().describe('Optional: Describe your target audience.'),
});
export type ImproveMenuItemDescriptionsInput = z.infer<
  typeof ImproveMenuItemDescriptionsInputSchema
>;

const ImproveMenuItemDescriptionsOutputSchema = z.object({
  improvedDescription: z.string().describe('The AI-improved description of the menu item.'),
});
export type ImproveMenuItemDescriptionsOutput = z.infer<
  typeof ImproveMenuItemDescriptionsOutputSchema
>;

export async function improveMenuItemDescriptions(
  input: ImproveMenuItemDescriptionsInput
): Promise<ImproveMenuItemDescriptionsOutput> {
  return improveMenuItemDescriptionsFlow(input);
}

const improveMenuItemDescriptionsPrompt = ai.definePrompt({
  name: 'improveMenuItemDescriptionsPrompt',
  input: {schema: ImproveMenuItemDescriptionsInputSchema},
  output: {schema: ImproveMenuItemDescriptionsOutputSchema},
  prompt: `You are a marketing expert specializing in creating enticing menu item descriptions for restaurants. Your goal is to take an existing menu item description and make it more appealing to customers, increasing sales and customer satisfaction.

Here is the menu item name: {{menuItemName}}
Here is the existing description: {{existingDescription}}

{{~#if styleGuide}}Here is a style guide to adhere to: {{styleGuide}}{{/if}}
{{~#if targetAudience}}Here is information on the target audience: {{targetAudience}}{{/if}}

Improve the menu item description based on the above information. The improved description should be concise, accurate, and mouth-watering. Focus on the key ingredients, flavors, and the overall dining experience.
`,
});

const improveMenuItemDescriptionsFlow = ai.defineFlow(
  {
    name: 'improveMenuItemDescriptionsFlow',
    inputSchema: ImproveMenuItemDescriptionsInputSchema,
    outputSchema: ImproveMenuItemDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await improveMenuItemDescriptionsPrompt(input);
    return output!;
  }
);
