'use client';

import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import AutoScrollToolbar from './AutoScrollToolbar';
import ProfileSwitcher, { PlayerProfile } from './ProfileSwitcher';
import SectionLyricsEditor from './SectionLyricsEditor';

const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const KEY_OPTIONS = [
  'C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B',
  'Am', 'Bbm', 'Bm', 'Cm', 'C#m', 'Dm', 'Ebm', 'Em', 'Fm', 'F#m', 'Gm', 'G#m',
];

function parseKey(key?: string | null): { root: string; isMinor: boolean } | null {
  if (!key) return null;
  const match = key.trim().match(/^([A-G][b#]?)(m)?$/);
  if (!match) return null;
  return { root: match[1], isMinor: Boolean(match[2]) };
}

function getNoteIndex(note: string): number {
  const parsed = parseKey(note);
  const root = parsed ? parsed.root : note.trim();
  const sharpIdx = NOTES_SHARP.indexOf(root);
  if (sharpIdx !== -1) return sharpIdx;
  return NOTES_FLAT.indexOf(root);
}

function transposeChord(chordStr: string, semitones: number): string {
  if (!chordStr) return '';
  const match = chordStr.match(/^([A-G][b#]?)(.*)$/);
  if (!match) return chordStr;

  const [, root, modifier] = match;
  const index = getNoteIndex(root);
  if (index === -1) return chordStr;

  const newIndex = (((index + semitones) % 12) + 12) % 12;
  return `${NOTES_SHARP[newIndex]}${modifier}`;
}

function getSemitoneDistance(fromKey?: string | null, toKey?: string | null): number {
  if (!fromKey || !toKey) return 0;
  const fromIdx = getNoteIndex(fromKey);
  const toIdx = getNoteIndex(toKey);
  if (fromIdx === -1 || toIdx === -1) return 0;
  return (toIdx - fromIdx + 12) % 12;
}

interface SongSection {
  id: string;
  type: string;
  label: string;
  orderIndex: number;
  lines: Array<{
    id: string;
    lineIndex: number;
    text: string;
    chords: Array<{
      id: string;
      position: number;
      chord: string;
    }>;
  }>;
}

interface SongViewerProps {
  initialSong: {
    id: string;
    title: string;
    artist: string;
    originalKey: string;
    sections: SongSection[];
  };
}

interface ChordPlacement {
  id: string;
  position: number;
  chord: string;
}

function buildChordLine(chords: ChordPlacement[], semitones: number, lineLength: number) {
  const sorted = [...chords]
    .map((c) => ({
      id: c.id,
      pos: Math.min(Math.max(0, c.position), Math.max(0, lineLength)),
      label: transposeChord(c.chord, semitones),
    }))
    .sort((a, b) => a.pos - b.pos);

  const slots: Array<{ id: string; label: string; spacesBefore: number }> = [];
  let cursor = 0;

  for (const item of sorted) {
    // At least 1 space between adjacent chords so they don't fuse
    const target = slots.length === 0 ? item.pos : Math.max(item.pos, cursor + 1);
    const spacesBefore = Math.max(0, target - cursor);
    slots.push({ id: item.id, label: item.label, spacesBefore });
    cursor = target + item.label.length;
  }

  return slots;
}

export default function SongViewer({ initialSong }: SongViewerProps) {
  const [sections, setSections] = useState<SongSection[]>(initialSong.sections);
  const [currentKey, setCurrentKey] = useState(initialSong.originalKey);
  const [profile, setProfile] = useState<PlayerProfile>('bassist');
  const [capoFret, setCapoFret] = useState<number>(0);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);

  useEffect(() => {
    setSections(initialSong.sections);
    setCurrentKey(initialSong.originalKey);
    setCapoFret(0);
    setEditingSectionId(null);
  }, [initialSong.id, initialSong.originalKey, initialSong.sections]);

  const concertSemitones = getSemitoneDistance(initialSong.originalKey, currentKey);
  const displayedSemitones =
    profile === 'guitarist' ? concertSemitones - capoFret : concertSemitones;

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(sections);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setSections(items);
  };

  const scrollToSection = (sectionId: string) => {
    document
      .getElementById(`section-${sectionId}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Header & Controls */}
      <div className="w-full bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{initialSong.title}</h1>
            <p className="text-gray-500 font-medium">{initialSong.artist}</p>
          </div>
          <div className="flex items-center gap-2 print:hidden">
            <ProfileSwitcher profile={profile} onChange={setProfile} />
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 transition"
            >
              Print / PDF
            </button>
          </div>
        </div>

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
              {KEY_OPTIONS.map((key) => (
                <option key={key} value={key}>
                  {key}
                </option>
              ))}
            </select>
          </div>

          <span className="text-xs font-medium text-gray-500">
            Orig: <strong className="text-gray-800">{initialSong.originalKey}</strong>
          </span>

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
                {Array.from({ length: 11 }, (_, i) => i + 1).map((fret) => (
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

      {/* Sticky Quick-Jump Navigation Bar */}
      <div className="sticky top-4 z-40 w-full bg-white/95 backdrop-blur-md py-3 mb-6 border border-gray-200 shadow-sm rounded-xl px-4 flex items-center space-x-2 overflow-x-auto">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2">Jump:</span>
        {sections.map((section, index) => (
          <button
            key={section.id || index}
            onClick={() => scrollToSection(section.id)}
            className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold transition whitespace-nowrap"
          >
            {section.label || section.type}
          </button>
        ))}
      </div>

      {/* Reorderable Section Cards */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="song-sections">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="w-full space-y-4">
              {sections.map((section, index) => (
                <Draggable key={section.id} draggableId={section.id} index={index}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      id={`section-${section.id}`}
                      className="w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-6 relative"
                    >
                      <div className="flex items-center justify-between mb-4 gap-3">
                        <div className="flex items-center space-x-3">
                          <div
                            {...provided.dragHandleProps}
                            className="text-gray-400 hover:text-gray-600 cursor-grab"
                          >
                            ⠿
                          </div>
                          <h3 className="text-sm font-bold uppercase tracking-wider text-blue-600">
                            {section.label || section.type}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3 print:hidden">
                          {editingSectionId !== section.id && (
                            <button
                              type="button"
                              onClick={() => setEditingSectionId(section.id)}
                              className="text-xs font-semibold text-blue-600 hover:text-blue-800 px-2.5 py-1 rounded-md hover:bg-blue-50 transition"
                            >
                              Edit Lyrics
                            </button>
                          )}
                          <span className="text-xs text-gray-400">Drag to reorder</span>
                        </div>
                      </div>

                      {editingSectionId === section.id ? (
                        <SectionLyricsEditor
                          songId={initialSong.id}
                          sectionId={section.id}
                          sectionLabel={section.label || section.type}
                          lines={section.lines}
                          onCancel={() => setEditingSectionId(null)}
                          onSaved={(savedSectionId, updatedLines) => {
                            const byId = new Map(updatedLines.map((l) => [l.id, l.text]));
                            setSections((prev) =>
                              prev.map((sec) => {
                                if (sec.id !== savedSectionId) return sec;
                                return {
                                  ...sec,
                                  lines: sec.lines.map((line) => {
                                    if (!byId.has(line.id)) return line;
                                    const nextText = byId.get(line.id)!;
                                    const maxPos = Math.max(0, nextText.length - 1);
                                    return {
                                      ...line,
                                      text: nextText,
                                      chords: line.chords.map((c) => ({
                                        ...c,
                                        position: Math.min(Math.max(0, c.position), maxPos),
                                      })),
                                    };
                                  }),
                                };
                              })
                            );
                            setEditingSectionId(null);
                          }}
                        />
                      ) : (
                        <div className="space-y-4 font-mono text-sm overflow-x-auto">
                          {section.lines.map((line) => {
                            if (profile === 'singer') {
                              return (
                                <div key={line.id} className="font-sans text-lg leading-relaxed text-gray-800">
                                  {line.text}
                                </div>
                              );
                            }
                          
                            const chordSlots = buildChordLine(line.chords, displayedSemitones, line.text.length);
                          
                            return (
                              <div key={line.id} className="leading-snug">
                                <div className="whitespace-pre text-blue-700 font-bold text-xs select-none">
                                  {chordSlots.map((slot) => (
                                    <React.Fragment key={slot.id}>
                                      {' '.repeat(slot.spacesBefore)}
                                      <span>{slot.label}</span>
                                    </React.Fragment>
                                  ))}
                                </div>
                                <div className="whitespace-pre text-gray-800">{line.text}</div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                  </div>
                )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <AutoScrollToolbar />
    </div>
  );
}