import type { Metadata } from 'next';
import { ProfilView } from '@/views/ProfilView';

export const metadata: Metadata = { title: 'Profil' };
export default function Page() { return <ProfilView />; }
