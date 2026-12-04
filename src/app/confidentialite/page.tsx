import type { Metadata } from 'next';
import { confidentialite } from '@/content/legal';
import { LegalView } from '@/views/LegalView';

export const metadata: Metadata = { title: 'Confidentialité' };
export default function Page() { return <LegalView page={confidentialite} />; }
