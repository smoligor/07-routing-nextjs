import { notFound } from 'next/navigation';
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/notes';
import { NOTE_TAGS } from '@/lib/tags';
import type { NoteTag } from '@/types/note';
import NotesClient from './Notes.client';

interface NotesByTagPageProps {
  params: Promise<{ slug: string[] }>;
}

const isValidTag = (value: string): value is NoteTag | 'all' =>
  value === 'all' || NOTE_TAGS.includes(value as NoteTag);

export default async function NotesByTagPage({ params }: NotesByTagPageProps) {
  const { slug } = await params;
  const [tag] = slug;

  if (slug.length !== 1 || !isValidTag(tag)) {
    notFound();
  }

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () => fetchNotes({ page: 1, perPage: 12, search: '', tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={tag} tag={tag} />
    </HydrationBoundary>
  );
}
