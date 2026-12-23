import { Suspense } from 'react';
import SongViewer from '@/components/SongViewer';
import SongForm from '@/components/SongForm';
import LibraryAndSetlists from '@/components/LibraryAndSetlists';
import { prisma } from '@/lib/prisma';
import { getSongsLibrary, getSetlists } from '@/app/setlist-actions';
import { redirect } from 'next/navigation';

export const instant = false;

interface PageProps {
  searchParams: Promise<{ songId?: string }>;
}

// Inner component to handle Library & Setlists DB queries inside Suspense
async function LibraryContent() {
  const songs = await getSongsLibrary();
  const setlists = await getSetlists();

  return (
    <LibraryAndSetlists
      songs={songs}
      setlists={setlists}
      onSelectSong={async (id) => {
        'use server';
        redirect(`/?songId=${id}`);
      }}
    />
  );
}

// Inner component to handle searchParams safely inside Suspense
async function SongDisplayContent({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const targetSongId = resolvedParams?.songId;

  let song = null;
  if (targetSongId) {
    song = await prisma.song.findUnique({
      where: { id: targetSongId },
      include: {
        sections: {
          include: {
            lines: { include: { chords: true }, orderBy: { lineIndex: 'asc' } },
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
    });
  }

  if (!song) {
    song = await prisma.song.findFirst({
      include: {
        sections: {
          include: {
            lines: { include: { chords: true }, orderBy: { lineIndex: 'asc' } },
          },
          orderBy: { orderIndex: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  return (
    song && (
      <div className="w-full max-w-4xl">
        <SongViewer key={song.id} initialSong={song} />
      </div>
    )
  );
}

export default function Page({ searchParams }: PageProps) {
  return (
    <main className="w-full min-h-screen bg-gray-100 p-4 sm:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">ChordMap Live</h1>
        <SongForm />
      </div>

      <Suspense fallback={<div className="text-gray-500 mb-6">Loading library...</div>}>
        <LibraryContent />
      </Suspense>

      <Suspense fallback={<div className="text-gray-500 mt-6">Loading song chart...</div>}>
        <SongDisplayContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}