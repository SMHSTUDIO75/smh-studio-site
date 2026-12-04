import type { Metadata } from 'next';
import { WorkView } from '@/views/WorkView';

export const metadata: Metadata = { title: 'Work' };
export default function Page() { return <WorkView />; }
