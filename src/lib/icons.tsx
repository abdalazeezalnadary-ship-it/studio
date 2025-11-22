import React from 'react';
import { Soup, Wine, Cake, UtensilsCrossed, Leaf } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  drink: Wine,
  beverage: Wine,
  dessert: Cake,
  sweet: Cake,
  appetizer: Soup,
  starter: Soup,
  soup: Soup,
  salad: Leaf,
  main: UtensilsCrossed,
  meal: UtensilsCrossed,
  entree: UtensilsCrossed,
};

export const getSectionIcon = (sectionTitle: string): React.ReactElement => {
  const title = sectionTitle.toLowerCase();
  for (const key in iconMap) {
    if (title.includes(key)) {
      const IconComponent = iconMap[key];
      return <IconComponent className="h-6 w-6" />;
    }
  }
  const DefaultIcon = UtensilsCrossed;
  return <DefaultIcon className="h-6 w-6" />;
};
