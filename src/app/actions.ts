'use server';

import { generateMenuItems, type GenerateMenuItemsInput } from '@/ai/flows/generate-menu-items';
import { generateMenuSections, type GenerateMenuSectionsInput } from '@/ai/flows/generate-menu-sections';
import { improveMenuItemDescriptions, type ImproveMenuItemDescriptionsInput } from '@/ai/flows/improve-menu-item-descriptions';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function handleGenerateSections(input: GenerateMenuSectionsInput) {
  try {
    const result = await generateMenuSections(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating menu sections:', error);
    return { success: false, error: 'Failed to generate menu sections.' };
  }
}

export async function handleGenerateItems(input: GenerateMenuItemsInput) {
  try {
    const result = await generateMenuItems(input);
    const genericImage = PlaceHolderImages.find(img => img.id === 'generic-dish') || PlaceHolderImages[0];
    
    // Add placeholder image data to the generated items
    const itemsWithImages = result.menuItems.map(item => ({
      ...item,
      id: `${input.section}-${item.name.replace(/\s+/g, '-')}-${Math.random().toString(36).substring(2, 9)}`,
      imageUrl: genericImage.imageUrl,
      imageHint: genericImage.imageHint,
    }));

    return { success: true, data: { menuItems: itemsWithImages } };
  } catch (error) {
    console.error('Error generating menu items:', error);
    return { success: false, error: 'Failed to generate menu items.' };
  }
}

export async function handleImproveDescription(input: ImproveMenuItemDescriptionsInput) {
  try {
    const result = await improveMenuItemDescriptions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error improving description:', error);
    return { success: false, error: 'Failed to improve description.' };
  }
}
