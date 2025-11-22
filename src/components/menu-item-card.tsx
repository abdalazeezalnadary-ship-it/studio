'use client';

import Image from 'next/image';
import type { MenuData, MenuItem } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ImproveDescriptionDialog } from './ai-dialogs';

interface MenuItemCardProps {
  item: MenuItem;
  sectionTitle: string;
  theme: string;
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
}

export default function MenuItemCard({ item, sectionTitle, theme, menuData, onMenuUpdate }: MenuItemCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 animate-in fade-in duration-500 bg-card/60">
      <CardHeader className="p-0">
        <div className="relative aspect-video w-full">
            <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={item.imageHint}
            />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-6">
        <CardTitle className="font-headline text-2xl mb-2">{item.name}</CardTitle>
        <p className="text-muted-foreground text-base">{item.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-6 pt-0">
        <p className="text-2xl font-bold text-accent font-headline tracking-wider">
            ${item.price.toFixed(2)}
        </p>
        <ImproveDescriptionDialog
            item={item}
            sectionTitle={sectionTitle}
            theme={theme}
            onMenuUpdate={onMenuUpdate}
            menuData={menuData}
        />
      </CardFooter>
    </Card>
  );
}
