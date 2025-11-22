import { config } from 'dotenv';
config();

import '@/ai/flows/generate-menu-items.ts';
import '@/ai/flows/generate-menu-sections.ts';
import '@/ai/flows/improve-menu-item-descriptions.ts';
import '@/ai/flows/refine-dish-descriptions.ts';