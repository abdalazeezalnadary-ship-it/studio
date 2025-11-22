'use server';

/**
 * @fileOverview A flow for generating menu items and descriptions using AI.
 *
 * - generateMenuItems - A function that generates menu items and descriptions.
 * - GenerateMenuItemsInput - The input type for the generateMenuItems function.
 * - GenerateMenuItemsOutput - The return type for the generateMenuItems function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMenuItemsInputSchema = z.object({
  section: z.string().describe('The section of the menu to generate items for (e.g., Appetizers, Main Courses, Desserts).'),
  theme: z.string().describe('The overall theme or style of the restaurant (e.g., Italian, Modern American, Vegan).'),
  numItems: z.number().describe('The number of menu items to generate.'),
});
export type GenerateMenuItemsInput = z.infer<typeof GenerateMenuItemsInputSchema>;

const MenuItemSchema = z.object({
  name: z.string().describe('The name of the menu item.'),
  description: z.string().describe('A detailed and appealing description of the menu item.'),
  price: z.number().describe('The price of the menu item.'),
});

const GenerateMenuItemsOutputSchema = z.object({
  menuItems: z.array(MenuItemSchema).describe('An array of generated menu items.'),
});
export type GenerateMenuItemsOutput = z.infer<typeof GenerateMenuItemsOutputSchema>;

export async function generateMenuItems(input: GenerateMenuItemsInput): Promise<GenerateMenuItemsOutput> {
  return generateMenuItemsFlow(input);
}

const generateMenuItemsPrompt = ai.definePrompt({
  name: 'generateMenuItemsPrompt',
  input: {schema: GenerateMenuItemsInputSchema},
  output: {schema: GenerateMenuItemsOutputSchema},
  prompt: `You are a creative chef specializing in designing restaurant menus.

You will generate {{numItems}} menu items for the {{section}} section of a restaurant with a {{theme}} theme.  Each menu item should have a name, a detailed description, and a price.

Output the menu items as a JSON array.

Example:
{
  "menuItems": [
    {
      "name": "Spicy Tomato Soup",
      "description": "A tangy and spicy tomato soup, served with fresh basil.",
      "price": 7.99
    },
    {
      "name": "Grilled Cheese Sandwich",
      "description": "Cheddar cheese melted between two slices of wheat bread. Served with potato chips.",
      "price": 9.99
    }
  ]
}

Consider the theme of the restaurant when creating the menu items and descriptions.

Section: {{{section}}}
Theme: {{{theme}}}
Number of Items: {{{numItems}}}
`,
});

const generateMenuItemsFlow = ai.defineFlow(
  {
    name: 'generateMenuItemsFlow',
    inputSchema: GenerateMenuItemsInputSchema,
    outputSchema: GenerateMenuItemsOutputSchema,
  },
  async input => {
    const {output} = await generateMenuItemsPrompt(input);
    return output!;
  }
);
