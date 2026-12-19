'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

function isChordLine(line: string): boolean {
  const words = line.trim().split(/\s+/);
  const chordRegex = /^[A-G][b#]?(m|maj|min|dim|aug|sus[24]?|add[0-9]|2|4|5|6|7|9|11|13)*(\/[A-G][b#]?)?$/;
  return words.length > 0 && words.every((w) => chordRegex.test(w));
}

function parseChordPositions(chordLine: string) {
  const chords: { chord: string; position: number }[] = [];
  const regex = /\S+/g;
  let match;
  while ((match = regex.exec(chordLine)) !== null) {
    chords.push({
      chord: match[0],
      position: match.index,
    });
  }
  return chords;
}

export async function createSong(formData: FormData) {
  const title = formData.get('title') as string;
  const artist = formData.get('artist') as string;
  const originalKey = formData.get('originalKey') as string;
  const rawContent = formData.get('rawContent') as string;

  if (!title || !artist) return;

  // Split content by bracket headers e.g. [Verse 1], [Chorus] instead of relying strictly on blank lines
  const rawSections = rawContent.split(/(?=\[[^\]]+\])/).filter((s) => s.trim().length > 0);

  const sectionsData = rawSections.map((sectionText, sIndex) => {
    const rawLines = sectionText
      .split('\n')
      .map((l) => l.trimEnd())
      .filter((l) => l.trim().length > 0); // Filters out any blank space between header & chords!

    let label = `Section ${sIndex + 1}`;
    let type = 'verse';
    let linesToProcess = rawLines;

    if (rawLines.length > 0 && rawLines[0].trim().startsWith('[') && rawLines[0].trim().endsWith(']')) {
      label = rawLines[0].trim().slice(1, -1).trim();
      const lowerLabel = label.toLowerCase();

      if (lowerLabel.includes('chorus')) type = 'chorus';
      else if (lowerLabel.includes('bridge')) type = 'bridge';
      else if (lowerLabel.includes('intro')) type = 'intro';
      else if (lowerLabel.includes('outro')) type = 'outro';
      else type = 'verse';

      linesToProcess = rawLines.slice(1);
    }

    const parsedLines: { lineIndex: number; text: string; chords: { create: { position: number; chord: string }[] } }[] = [];
    let lIndex = 0;

    for (let i = 0; i < linesToProcess.length; i++) {
      const current = linesToProcess[i];
      const next = linesToProcess[i + 1];

      // Pair chord line with lyric line
      if (isChordLine(current) && next && !isChordLine(next)) {
        parsedLines.push({
          lineIndex: lIndex++,
          text: next,
          chords: {
            create: parseChordPositions(current),
          },
        });
        i++; // Skip paired lyric line
      } 
      // Standalone chord line (e.g., intro/instrumental)
      else if (isChordLine(current)) {
        parsedLines.push({
          lineIndex: lIndex++,
          text: '',
          chords: {
            create: parseChordPositions(current),
          },
        });
      } 
      // Plain lyric line
      else {
        parsedLines.push({
          lineIndex: lIndex++,
          text: current,
          chords: { create: [] },
        });
      }
    }

    return {
      type,
      label,
      orderIndex: sIndex,
      lines: {
        create: parsedLines,
      },
    };
  });

  await prisma.song.create({
    data: {
      title,
      artist,
      originalKey: originalKey || 'C',
      sections: {
        create: sectionsData,
      },
    },
  });

  revalidatePath('/');
}

export async function deleteSong(songId: string) {
  await prisma.song.delete({
    where: { id: songId },
  });

  revalidatePath('/');
}