'use client';

import type { MenuData } from '@/lib/types';
import MenuSection from './menu-section';

interface MenuDisplayProps {
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
  theme: string;
}

export default function MenuDisplay({ menuData, onMenuUpdate, theme }: MenuDisplayProps) {
  const sections = Object.keys(menuData);

  return (
    <div className="space-y-12">
      {sections.length > 0 ? (
        sections.map((sectionTitle) => (
          <MenuSection
            key={sectionTitle}
            sectionTitle={sectionTitle}
            items={menuData[sectionTitle]}
            theme={theme}
            onMenuUpdate={onMenuUpdate}
            menuData={menuData}
          />
        ))
      ) : (
        <div className="text-center py-12">
          <h2 className="font-headline text-2xl text-muted-foreground">Your menu is empty.</h2>
          <p className="mt-2">Try importing a JSON file or using the AI to generate sections.</p>
        </div>
      )}
    </div>
  );
}
