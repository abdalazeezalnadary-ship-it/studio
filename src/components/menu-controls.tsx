'use client';

import React, { useRef, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import type { MenuData, MenuItem } from '@/lib/types';
import { FileUp, Sparkles, Wand2 } from 'lucide-react';
import { GenerateSectionsDialog } from '@/components/ai-dialogs';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface MenuControlsProps {
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
  theme: string;
  onSetTheme: (theme: string) => void;
}

export default function MenuControls({ menuData, onMenuUpdate, theme, onSetTheme }: MenuControlsProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const genericImage = PlaceHolderImages.find(img => img.id === 'generic-dish') || PlaceHolderImages[0];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result;
        if (typeof content !== 'string') throw new Error('File content is not a string');
        const parsedJson = JSON.parse(content);

        if (typeof parsedJson !== 'object' || parsedJson === null || Array.isArray(parsedJson)) {
          throw new Error('Invalid JSON format. Expected an object with sections as keys.');
        }

        const newMenuData: MenuData = {};
        for (const section in parsedJson) {
          if (Object.prototype.hasOwnProperty.call(parsedJson, section) && Array.isArray(parsedJson[section])) {
            newMenuData[section] = parsedJson[section].map((item: any, index: number) => ({
              id: `${section}-${item.name?.replace(/\s+/g, '-') || 'item'}-${index}`,
              name: item.name || 'Unnamed Item',
              description: item.description || '',
              price: typeof item.price === 'number' ? item.price : 0,
              imageUrl: item.imageUrl || genericImage.imageUrl,
              imageHint: item.imageHint || genericImage.imageHint,
            }));
          }
        }
        onMenuUpdate(newMenuData);
        toast({ title: 'Success', description: 'Menu imported successfully.' });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Import Error',
          description: error instanceof Error ? error.message : 'Invalid JSON file.',
        });
      }
    };
    reader.onerror = () => {
      toast({
          variant: 'destructive',
          title: 'Import Error',
          description: 'Could not read the file.',
        });
    }
    reader.readAsText(file);
    
    // Reset file input
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const triggerFileSelect = () => fileInputRef.current?.click();

  return (
    <div className="mb-8 p-4 rounded-lg bg-card/80 backdrop-blur-sm border shadow-md flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".json" className="hidden" />
        <Button onClick={triggerFileSelect} variant="outline">
          <FileUp /> Import from JSON
        </Button>
        <GenerateSectionsDialog theme={theme} menuData={menuData} onMenuUpdate={onMenuUpdate} />
      </div>
       <div className="flex items-center gap-2">
          <Label htmlFor="theme-input" className="font-headline">
            <Wand2 className="inline-block mr-2" />
            Restaurant Theme:
          </Label>
          <Input 
            id="theme-input"
            value={theme}
            onChange={(e) => onSetTheme(e.target.value)}
            className="w-48"
            placeholder="e.g., Rustic Italian"
          />
       </div>
    </div>
  );
}
