'use client';

import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import AutoScrollToolbar from './AutoScrollToolbar';

type PlayerProfile = 'singer' | 'bassist' | 'guitarist';

// ... keep your existing NOTES_SHARP, NOTES_FLAT, transposeChord, getSemitoneDistance ...
// ... keep your existing SongSection and SongViewerProps interfaces ...

export default function SongViewer({ initialSong }: SongViewerProps) {
  const [sections, setSections] = useState<SongSection[]>(initialSong.sections);
  const [currentKey, setCurrentKey] = useState(initialSong.originalKey);
  const [profile, setProfile] = useState<PlayerProfile>('bassist');
  const [capoFret, setCapoFret] = useState<number>(0);

  // Remember the user's profile on this device
  useEffect(() => {
    const saved = localStorage.getItem('chordmap-profile') as PlayerProfile | null;
    if (saved === 'singer' || saved === 'bassist' || saved === 'guitarist') {
      setProfile(saved);
    }
  }, []);

  const handleProfileChange = (next: PlayerProfile) => {
    setProfile(next);
    localStorage.setItem('chordmap-profile', next);
  };

  // Base transposition to the band's concert key
  const concertSemitones = getSemitoneDistance(initialSong.originalKey, currentKey);
  // Guitarists shift chord shapes DOWN by the capo fret to keep sounding in concertKey
  const displayedSemitones =
    profile === 'guitarist' ? concertSemitones - capoFret : concertSemitones;

  // ... keep handleDragEnd and scrollToSection ...

  return (
    <div className="w-full flex flex-col items-center">
      {/* Song Header, Profile Switcher, Key & Capo Controls */}
      <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{initialSong.title}</h1>
            <p className="text-gray-500 font-medium">{initialSong.artist}</p>
          </div>

          {/* Profile Toggle */}
          <div className="flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200">
            {(['singer', 'bassist', 'guitarist'] as PlayerProfile[]).map((role) => (
              <button
                key={role}
                onClick={() => handleProfileChange(role)}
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
        </div>

        {/* Key & Capo Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
              Key:
            </label>
            <select
              value={currentKey}
              onChange={(e) => setCurrentKey(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-2.5 py-1 text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            >
              {['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'].map((key) => (
                <option key={key} value={key}>
                  {key}
                </option>
              ))}
            </select>
          </div>

          {profile === 'guitarist' && (
            <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
              <label className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Capo:
              </label>
              <select
                value={capoFret}
                onChange={(e) => setCapoFret(Number(e.target.value))}
                className="bg-white border border-blue-300 rounded-md px-2.5 py-1 text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <option value={0}>None</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((fret) => (
                  <option key={fret} value={fret}>
                    Fret {fret}
                  </option>
                ))}
              </select>
              {capoFret > 0 && (
                <span className="text-xs font-medium text-blue-700">
                  (Plays shapes in {transposeChord(currentKey, -capoFret)})
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ... keep your Quick-Jump Navigation Bar ... */}

      {/* Inside your Draggable section card's line mapping: */}
      {/*
      <div className="space-y-4 font-mono text-sm">
        {section.lines.map((line) => (
          <div
            key={line.id}
            className={`relative pb-1 ${profile === 'singer' ? 'pt-0' : 'pt-4'}`}
          >
            {profile !== 'singer' && (
              <div className="flex space-x-3 text-blue-700 font-bold text-xs absolute top-0">
                {line.chords.map((c) => (
                  <span key={c.id}>
                    {transposeChord(c.chord, displayedSemitones)}
                  </span>
                ))}
              </div>
            )}
            <div
              className={`font-sans text-gray-800 ${
                profile === 'singer' ? 'text-lg leading-relaxed' : ''
              }`}
            >
              {line.text}
            </div>
          </div>
        ))}
      </div>
      */}

      <AutoScrollToolbar />
    </div>
  );
}