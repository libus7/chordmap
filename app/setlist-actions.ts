'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function getSongsLibrary() {
  return await prisma.song.findMany({
    orderBy: { title: 'asc' },
    include: { sections: true },
  });
}

export async function createSetlist(name: string, songIds: string[]) {
  if (!name || songIds.length === 0) return;

  await prisma.setlist.create({
    data: {
      name,
      songs: {
        create: songIds.map((id, index) => ({
          songId: id,
          orderIndex: index,
        })),
      },
    },
  });

  revalidatePath('/');
}

export async function getSetlists() {
  return await prisma.setlist.findMany({
    include: {
      songs: {
        include: { song: true },
        orderBy: { orderIndex: 'asc' },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function deleteSetlist(setlistId: string) {
  await prisma.setlist.delete({
    where: { id: setlistId },
  });
  revalidatePath('/');
}

// --- NEW ACTION: Update Setlist (Reorder, Rename, Add/Remove Songs) ---

export interface SetlistSongInput {
  songId: string;
  customTitle?: string | null;
}

export async function updateSetlist(
  setlistId: string,
  name: string,
  songItems: SetlistSongInput[]
) {
  if (!setlistId || !name) return;

  await prisma.$transaction(async (tx) => {
    // 1. Update the setlist title/name
    await tx.setlist.update({
      where: { id: setlistId },
      data: { name },
    });

    // 2. Remove existing setlist-song relationships
    await tx.setlistSong.deleteMany({
      where: { setlistId },
    });

    // 3. Re-create relationships with updated orderIndex and optional customTitle
    if (songItems.length > 0) {
      await tx.setlistSong.createMany({
        data: songItems.map((item, index) => ({
          setlistId,
          songId: item.songId,
          orderIndex: index,
          customTitle: item.customTitle || null,
        })),
      });
    }
  });

  revalidatePath('/');
}