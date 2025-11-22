'use client';

import type { MenuData, MenuSectionItems } from '@/lib/types';
import { getSectionIcon } from '@/lib/icons.tsx';
import MenuItemCard from './menu-item-card';
import { GenerateItemsDialog } from './ai-dialogs';
import { Separator } from './ui/separator';

interface MenuSectionProps {
  sectionTitle: string;
  items: MenuSectionItems;
  theme: string;
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
}

export default function MenuSection({ sectionTitle, items, theme, menuData, onMenuUpdate }: MenuSectionProps) {
  return (
    <section className="animate-in fade-in duration-500" aria-labelledby={`section-${sectionTitle.replace(/\s+/g, '-')}`}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 id={`section-${sectionTitle.replace(/\s+/g, '-')}`} className="font-headline text-3xl md:text-4xl text-primary flex items-center gap-4">
          {getSectionIcon(sectionTitle)}
          {sectionTitle}
        </h2>
        <GenerateItemsDialog
          section={sectionTitle}
          theme={theme}
          onMenuUpdate={onMenuUpdate}
          menuData={menuData}
        />
      </div>
      <Separator className="mb-8" />
      {items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              sectionTitle={sectionTitle}
              theme={theme}
              onMenuUpdate={onMenuUpdate}
              menuData={menuData}
            />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-8">This section has no items yet. Use the AI to add some!</p>
      )}
    </section>
  );
}
