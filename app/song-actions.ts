'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';

export async function deleteSong(songId: string) {
  if (!songId || typeof songId !== 'string') {
    return { ok: false, error: 'Invalid song ID.' };
  }
}

export interface EditableLineInput {
  id: string;
  text: string;
}

export async function updateSectionLyrics(
  songId: string,
  sectionId: string,
  lines: EditableLineInput[]
) {
  if (!songId || !sectionId) {
    return { ok: false, error: 'Song ID and section ID are required.' };
  }

  try {
    await prisma.$transaction(async (tx) => {
      for (const line of lines) {
        const nextText = line.text;
        const maxPos = Math.max(0, nextText.length - 1);

        await tx.chordLine.update({
          where: { id: line.id },
          data: { text: nextText },
        });

        const existingChords = await tx.chord.findMany({
          where: { chordLineId: line.id },
          select: { id: true, position: true },
        });

        for (const chord of existingChords) {
          const clampedPos = Math.min(Math.max(0, chord.position), maxPos);
          if (clampedPos !== chord.position) {
            await tx.chord.update({
              where: { id: chord.id },
              data: { position: clampedPos },
            });
          }
        }
      }
    });

    revalidatePath('/');
    return { ok: true };
  } catch (err) {
    console.error('Failed to update lyrics:', err);
    return { ok: false, error: 'Could not save lyrics.' };
  }
}
