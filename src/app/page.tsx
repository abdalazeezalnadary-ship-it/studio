'use client';

import { useState, useTransition } from 'react';
import type { MenuData, MenuItem } from '@/lib/types';
import { defaultMenu } from '@/lib/default-menu';
import { useToast } from '@/hooks/use-toast';

import Header from '@/components/header';
import MenuControls from '@/components/menu-controls';
import MenuDisplay from '@/components/menu-display';

export default function Home() {
  const [menuData, setMenuData] = useState<MenuData>(defaultMenu);
  const [theme, setTheme] = useState('Elegant American');
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  const handleUpdateMenu = (newMenuData: MenuData) => {
    setMenuData(newMenuData);
  };

  const handleSetTheme = (newTheme: string) => {
    setTheme(newTheme);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-8">
        <div className="mx-auto max-w-7xl">
          <MenuControls
            onMenuUpdate={handleUpdateMenu}
            menuData={menuData}
            theme={theme}
            onSetTheme={handleSetTheme}
          />
          <MenuDisplay
            menuData={menuData}
            onMenuUpdate={handleUpdateMenu}
            theme={theme}
          />
        </div>
      </main>
    </div>
  );
}
