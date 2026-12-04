import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projectBySlug, projects } from '@/content/projects';
import { ProjectView } from '@/views/ProjectView';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  return { title: p ? p.name : 'Projet', description: p?.summary };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!projectBySlug(slug)) notFound();
  return <ProjectView slug={slug} />;
}
