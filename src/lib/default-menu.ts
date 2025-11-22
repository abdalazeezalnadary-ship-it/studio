import type { MenuData } from './types';
import { PlaceHolderImages } from './placeholder-images';

const appetizer1 = PlaceHolderImages.find(img => img.id === 'appetizer-1')!;
const main1 = PlaceHolderImages.find(img => img.id === 'main-1')!;
const dessert1 = PlaceHolderImages.find(img => img.id === 'dessert-1')!;
const drink1 = PlaceHolderImages.find(img => img.id === 'drink-1')!;

export const defaultMenu: MenuData = {
  'Appetizers': [
    {
      id: 'appetizer-1',
      name: 'Artisan Soup of the Day',
      description: 'A comforting bowl of soup made with the freshest seasonal ingredients, served with a side of sourdough bread.',
      price: 9.50,
      imageUrl: appetizer1.imageUrl,
      imageHint: appetizer1.imageHint
    }
  ],
  'Main Courses': [
    {
      id: 'main-1',
      name: 'Filet Mignon',
      description: '8oz center-cut filet, perfectly grilled and topped with a red wine reduction. Served with garlic mashed potatoes and asparagus.',
      price: 42.00,
      imageUrl: main1.imageUrl,
      imageHint: main1.imageHint
    }
  ],
  'Desserts': [
    {
      id: 'dessert-1',
      name: 'Molten Chocolate Lava Cake',
      description: 'A decadent dark chocolate cake with a gooey, molten center, served warm with a scoop of vanilla bean ice cream.',
      price: 12.00,
      imageUrl: dessert1.imageUrl,
      imageHint: dessert1.imageHint
    }
  ],
  'Drinks': [
    {
      id: 'drink-1',
      name: 'House Cabernet Sauvignon',
      description: 'A full-bodied red wine with notes of dark cherry, plum, and a hint of oak. The perfect pairing for our main courses.',
      price: 14.00,
      imageUrl: drink1.imageUrl,
      imageHint: drink1.imageHint
    }
  ]
};
