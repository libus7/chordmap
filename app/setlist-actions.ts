'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

export async function createSetlist(name: string, songIds: string[]) {
  const trimmedName = name.trim();
  const orderedIds = Array.from(new Set(songIds));

  if (!trimmedName || orderedIds.length === 0) {
    return { ok: false, error: 'Setlist name and at least one song are required.' };
  }

  try {
    const setlist = await prisma.$transaction(async (tx) => {
      const created = await tx.setlist.create({
        data: { name: trimmedName },
      });

      await tx.setlistSong.createMany({
        data: orderedIds.map((songId, orderIndex) => ({
          setlistId: created.id,
          songId,
          orderIndex,
        })),
      });

      return created;
    });

    revalidatePath('/');
    return { ok: true, id: setlist.id };
  } catch (err) {
    console.error('Failed to create setlist:', err);
    return { ok: false, error: 'Could not create setlist.' };
  }
}

export async function getSongsLibrary() {
  return prisma.song.findMany({
    orderBy: { title: 'asc' },
    select: {
      id: true,
      title: true,
      artist: true,
      originalKey: true,
    },
  });
}

export async function getSetlists() {
  return prisma.setlist.findMany({
    orderBy: { date: 'desc' },
    include: {
      songs: {
        orderBy: { orderIndex: 'asc' },
        include: {
          song: {
            select: {
              id: true,
              title: true,
              artist: true,
              originalKey: true,
            },
          },
        },
      },
    },
  });
}

export async function updateSetlist(
  setlistId: string,
  name: string,
  songIds: string[]
) {
  const trimmedName = name.trim();
  if (!setlistId || !trimmedName) {
    return { ok: false, error: 'Setlist ID and name are required.' };
  }

  const orderedIds = Array.from(new Set(songIds));

  try {
    await prisma.$transaction(async (tx) => {
      await tx.setlist.update({
        where: { id: setlistId },
        data: { name: trimmedName },
      });

      await tx.setlistSong.deleteMany({
        where: { setlistId },
      });

      if (orderedIds.length > 0) {
        await tx.setlistSong.createMany({
          data: orderedIds.map((songId, orderIndex) => ({
            setlistId,
            songId,
            orderIndex,
          })),
        });
      }
    });

    revalidatePath('/');
    return { ok: true };
  } catch (err) {
    console.error('Failed to update setlist:', err);
    return { ok: false, error: 'Could not update setlist.' };
  }
}

export async function deleteSetlist(setlistId: string) {
  if (!setlistId) {
    return { ok: false, error: 'Setlist ID is required.' };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.setlistSong.deleteMany({ where: { setlistId } });
      await tx.setlist.delete({ where: { id: setlistId } });
    });

    revalidatePath('/');
    return { ok: true };
  } catch (err) {
    console.error('Failed to delete setlist:', err);
    return { ok: false, error: 'Could not delete setlist.' };
  }
}