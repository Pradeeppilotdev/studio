import { config } from 'dotenv';
import { resolve } from 'path';
config({ path: resolve(process.cwd(), '.env') });

import '@/ai/flows/chatbot-assistance.ts';
