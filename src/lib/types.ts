export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
}

export type MenuSectionItems = MenuItem[];

export type MenuData = Record<string, MenuSectionItems>;
