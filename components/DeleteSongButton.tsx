'use client';

import React, { useState, useTransition } from 'react';
import { deleteSong } from '@/app/song-actions';

interface DeleteSongButtonProps {
  songId: string;
  songTitle: string;
  onDeleted?: (songId: string) => void;
}

export default function DeleteSongButton({
  songId,
  songTitle,
  onDeleted,
}: DeleteSongButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleConfirm = () => {
    setError(null);
    startTransition(async () => {
      const result = await deleteSong(songId);
      if (!result.ok) {
        setError(result.error ?? 'Delete failed.');
        return;
      }
      setConfirming(false);
      onDeleted?.(songId);
    });
  };

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => {
          setError(null);
          setConfirming(true);
        }}
        aria-label={`Delete ${songTitle}`}
        className="px-2.5 py-1 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md border border-red-200 transition"
      >
        Delete
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        disabled={isPending}
        onClick={handleConfirm}
        className="px-2.5 py-1 text-xs font-bold text-white bg-red-600 hover:bg-red-700 disabled:opacity-50 rounded-md transition"
      >
        {isPending ? 'Deleting…' : 'Confirm'}
      </button>
      <button
        type="button"
        disabled={isPending}
        onClick={() => {
          setConfirming(false);
          setError(null);
        }}
        className="px-2 py-1 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-md border border-gray-200 transition"
      >
        Cancel
      </button>
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}