'use client';

import React, { useState, useTransition } from 'react';
import { updateSectionLyrics, EditableLineInput } from '@/app/song-actions';

export interface ChordLineRecord {
  id: string;
  text: string;
  chords?: unknown;
}

interface SectionLyricsEditorProps {
  songId: string;
  sectionId: string;
  sectionLabel: string;
  lines: ChordLineRecord[];
  onSaved: (sectionId: string, updatedLines: EditableLineInput[]) => void;
  onCancel: () => void;
}

export default function SectionLyricsEditor({
  songId,
  sectionId,
  sectionLabel,
  lines,
  onSaved,
  onCancel,
}: SectionLyricsEditorProps) {
  const [drafts, setDrafts] = useState<EditableLineInput[]>(
    lines.map((l) => ({ id: l.id, text: l.text }))
  );
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleLineChange = (id: string, lyrics: string) => {
    setDrafts((prev) =>
      prev.map((line) => (line.id === id ? { ...line, lyrics } : line))
    );
  };

  const handleSave = () => {
    setError(null);
    startTransition(async () => {
      const result = await updateSectionLyrics(songId, sectionId, drafts);
      if (!result.ok) {
        setError(result.error ?? 'Failed to save lyrics.');
        return;
      }
      onSaved(sectionId, drafts);
    });
  };

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 space-y-3 print:hidden">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-blue-800">
          Editing Lyrics — {sectionLabel}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isPending}
            onClick={handleSave}
            className="px-3 py-1 text-xs font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {isPending ? 'Saving…' : 'Save Lyrics'}
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={onCancel}
            className="px-3 py-1 text-xs font-semibold rounded-md bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      <div className="space-y-2">
        {drafts.map((line, idx) => (
          <div key={line.id} className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-gray-400 w-6 text-right shrink-0">
              {idx + 1}
            </span>
            <input
              type="text"
              value={line.text}
              onChange={(e) => handleLineChange(line.id, e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-2.5 py-1.5 font-mono text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}