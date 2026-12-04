import { HashApp } from '@/views/HashApp';
import { HomeView } from '@/views/HomeView';

export default function Page() {
  return process.env.NEXT_PUBLIC_TARGET === 'artifact' ? <HashApp /> : <HomeView />;
}
