'use client';

import React, { useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import type { MenuData, MenuItem } from '@/lib/types';
import * as actions from '@/app/actions';

// --- Generate Sections Dialog ---

const generateSectionsSchema = z.object({
  theme: z.string().min(3, 'Theme must be at least 3 characters long.'),
});

interface GenerateSectionsDialogProps {
  theme: string;
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
}

export function GenerateSectionsDialog({ theme, menuData, onMenuUpdate }: GenerateSectionsDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof generateSectionsSchema>>({
    resolver: zodResolver(generateSectionsSchema),
    defaultValues: { theme },
  });

  const onSubmit = (values: z.infer<typeof generateSectionsSchema>) => {
    startTransition(async () => {
      const result = await actions.handleGenerateSections(values);
      if (result.success && result.data) {
        const newMenuData = { ...menuData };
        result.data.sections.forEach((section) => {
          if (!newMenuData[section]) {
            newMenuData[section] = [];
          }
        });
        onMenuUpdate(newMenuData);
        toast({ title: 'Success', description: 'New sections added to your menu!' });
        setIsOpen(false);
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <Sparkles /> AI Generate Sections
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate Menu Sections</DialogTitle>
          <DialogDescription>Let AI create new sections for your menu based on a theme.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="theme"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Restaurant Theme</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Modern American, Vegan Bistro" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="animate-spin" /> : 'Generate'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// --- Generate Items Dialog ---

const generateItemsSchema = z.object({
  numItems: z.coerce.number().min(1, 'Must be at least 1').max(10, 'Cannot generate more than 10 items at once.'),
});

interface GenerateItemsDialogProps {
  section: string;
  theme: string;
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
}

export function GenerateItemsDialog({ section, theme, menuData, onMenuUpdate }: GenerateItemsDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof generateItemsSchema>>({
    resolver: zodResolver(generateItemsSchema),
    defaultValues: { numItems: 3 },
  });

  const onSubmit = (values: z.infer<typeof generateItemsSchema>) => {
    startTransition(async () => {
      const result = await actions.handleGenerateItems({ ...values, section, theme });
      if (result.success && result.data) {
        const newMenuData = { ...menuData };
        newMenuData[section] = [...(newMenuData[section] || []), ...result.data.menuItems];
        onMenuUpdate(newMenuData);
        toast({ title: 'Success', description: `${result.data.menuItems.length} new items added to ${section}.` });
        setIsOpen(false);
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Sparkles className="mr-2 h-4 w-4" /> Add Items with AI
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate Menu Items for "{section}"</DialogTitle>
          <DialogDescription>Let AI create new dishes for this section based on your restaurant's theme.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="numItems"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Number of Items</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="animate-spin" /> : 'Generate Items'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


// --- Improve Description Dialog ---

const improveDescriptionSchema = z.object({
  existingDescription: z.string(),
  styleGuide: z.string().optional(),
});

interface ImproveDescriptionDialogProps {
  item: MenuItem;
  sectionTitle: string;
  theme: string;
  menuData: MenuData;
  onMenuUpdate: (menuData: MenuData) => void;
}

export function ImproveDescriptionDialog({ item, sectionTitle, theme, menuData, onMenuUpdate }: ImproveDescriptionDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof improveDescriptionSchema>>({
    resolver: zodResolver(improveDescriptionSchema),
    defaultValues: { existingDescription: item.description, styleGuide: 'elegant and appetizing' },
  });

  const onSubmit = (values: z.infer<typeof improveDescriptionSchema>) => {
    startTransition(async () => {
      const result = await actions.handleImproveDescription({ 
          menuItemName: item.name, 
          existingDescription: values.existingDescription,
          styleGuide: values.styleGuide,
          targetAudience: `Diners at an ${theme} restaurant.`
      });

      if (result.success && result.data) {
        const newMenuData = { ...menuData };
        const sectionItems = [...newMenuData[sectionTitle]];
        const itemIndex = sectionItems.findIndex(i => i.id === item.id);
        if (itemIndex > -1) {
          sectionItems[itemIndex] = { ...sectionItems[itemIndex], description: result.data.improvedDescription };
          newMenuData[sectionTitle] = sectionItems;
          onMenuUpdate(newMenuData);
          toast({ title: 'Success', description: 'Description has been improved!' });
          form.reset({ existingDescription: result.data.improvedDescription, styleGuide: values.styleGuide });
          setIsOpen(false);
        }
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      }
    });
  };
  
  React.useEffect(() => {
    if (isOpen) {
        form.reset({ existingDescription: item.description, styleGuide: 'elegant and appetizing' });
    }
  }, [isOpen, item.description, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Wand2 className="h-5 w-5 text-accent-foreground" />
          <span className="sr-only">Improve description</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Improve Description for "{item.name}"</DialogTitle>
          <DialogDescription>Use AI to rewrite and enhance this item's description.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="existingDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea rows={5} placeholder="e.g., A delicious dish..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="styleGuide"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Style Guide (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., descriptive, humorous, elegant" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? <Loader2 className="animate-spin" /> : <><Wand2 className="mr-2 h-4 w-4" /> Improve</>}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
