'use server';

/**
 * @fileOverview A flow for generating menu sections based on a theme.
 *
 * - generateMenuSections - A function that generates menu sections.
 * - GenerateMenuSectionsInput - The input type for the generateMenuSections function.
 * - GenerateMenuSectionsOutput - The return type for the generateMenuSections function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMenuSectionsInputSchema = z.object({
  theme: z.string().describe('The theme for the menu sections.'),
});

export type GenerateMenuSectionsInput = z.infer<typeof GenerateMenuSectionsInputSchema>;

const GenerateMenuSectionsOutputSchema = z.object({
  sections: z
    .array(z.string())
    .describe('An array of menu sections generated based on the theme.'),
});

export type GenerateMenuSectionsOutput = z.infer<typeof GenerateMenuSectionsOutputSchema>;

export async function generateMenuSections(input: GenerateMenuSectionsInput): Promise<GenerateMenuSectionsOutput> {
  return generateMenuSectionsFlow(input);
}

const generateMenuSectionsPrompt = ai.definePrompt({
  name: 'generateMenuSectionsPrompt',
  input: {schema: GenerateMenuSectionsInputSchema},
  output: {schema: GenerateMenuSectionsOutputSchema},
  prompt: `You are a creative restaurant menu writer. Based on the provided theme, generate several menu sections.

Theme: {{{theme}}}

Sections:`,
});

const generateMenuSectionsFlow = ai.defineFlow(
  {
    name: 'generateMenuSectionsFlow',
    inputSchema: GenerateMenuSectionsInputSchema,
    outputSchema: GenerateMenuSectionsOutputSchema,
  },
  async input => {
    const {output} = await generateMenuSectionsPrompt(input);
    return output!;
  }
);
