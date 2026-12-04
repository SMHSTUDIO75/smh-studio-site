import type { Metadata } from 'next';
import { NotFoundView } from '@/views/NotFoundView';

export const metadata: Metadata = { title: 'Erreur 404' };
export default function NotFound() { return <NotFoundView />; }
