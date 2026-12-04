import type { Metadata } from 'next';
import { mentions } from '@/content/legal';
import { LegalView } from '@/views/LegalView';

export const metadata: Metadata = { title: 'Mentions légales' };
export default function Page() { return <LegalView page={mentions} />; }
