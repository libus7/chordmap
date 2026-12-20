'use client';

import React, { useEffect } from 'react';

export type PlayerProfile = 'singer' | 'bassist' | 'guitarist';

interface ProfileSwitcherProps {
  profile: PlayerProfile;
  onChange: (next: PlayerProfile) => void;
  storageKey?: string;
}

const PROFILES: PlayerProfile[] = ['singer', 'bassist', 'guitarist'];

export default function ProfileSwitcher({
  profile,
  onChange,
  storageKey = 'chordmap-profile',
}: ProfileSwitcherProps) {
  useEffect(() => {
    const saved = localStorage.getItem(storageKey) as PlayerProfile | null;
    if (saved && PROFILES.includes(saved) && saved !== profile) {
      onChange(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  const handleSelect = (next: PlayerProfile) => {
    localStorage.setItem(storageKey, next);
    onChange(next);
  };

  return (
    <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200 print:hidden">
      {PROFILES.map((role) => (
        <button
          key={role}
          type="button"
          onClick={() => handleSelect(role)}
          className={`px-3 py-1.5 rounded-md text-xs font-bold capitalize transition ${
            profile === role
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {role}
        </button>
      ))}
    </div>
  );
}