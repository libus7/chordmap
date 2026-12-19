// Define standard chromatic scales
const SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLATS  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

/**
 * Transposes a single musical note by a given number of semitones.
 */
function transposeNote(note: string, semitones: number, useFlats: boolean = false): string {
  const cleanNote = note.trim();
  // Check both scales to find the base index
  let index = SHARPS.indexOf(cleanNote);
  if (index === -1) index = FLATS.indexOf(cleanNote);
  if (index === -1) return note; // Return original if it's not a recognized note

  let newIndex = (index + semitones) % 12;
  if (newIndex < 0) newIndex += 12;

  const scale = useFlats ? FLATS : SHARPS;
  return scale[newIndex];
}

/**
 * Transposes a full chord string (e.g., "C/E", "Am7", "F#maj7").
 */
export function transposeChord(chord: string, semitones: number, useFlats: boolean = false): string {
  if (!chord) return '';

  // Handle slash chords (e.g., "C/E" -> transpose "C" and "E" independently)
  if (chord.includes('/')) {
    const [root, bass] = chord.split('/');
    return `${transposeChord(root, semitones, useFlats)}/${transposeChord(bass, semitones, useFlats)}`;
  }

  // Regex to match the root note at the beginning of the chord (e.g., "F#", "Bb", "C")
  // Matches 1 letter followed optionally by a sharp (#) or flat (b)
  const match = chord.match(/^([A-G][b#]?)(.*)$/);
  if (!match) return chord;

  const [, root, suffix] = match;
  const transposedRoot = transposeNote(root, semitones, useFlats);

  return `${transposedRoot}${suffix}`;
}