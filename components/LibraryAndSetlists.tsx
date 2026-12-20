'use client';

import { useEffect, useState, useTransition } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { createSetlist, deleteSetlist, updateSetlist } from '@/app/setlist-actions';
import DeleteSongButton from './DeleteSongButton';

interface Song {
  id: string;
  title: string;
  artist: string;
  originalKey: string;
}

interface SetlistWithSongs {
  id: string;
  name: string;
  date: Date;
  songs: Array<{
    song: Song;
    orderIndex: number;
  }>;
}

interface Props {
  songs: Song[];
  setlists: SetlistWithSongs[];
  onSelectSong: (songId: string) => void;
}

export default function LibraryAndSetlists({ songs, setlists, onSelectSong }: Props) {
  const [activeTab, setActiveTab] = useState<'library' | 'setlists' | 'builder'>('library');
  const [setName, setSetName] = useState('');
  const [selectedSongIds, setSelectedSongIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [setlistList, setSetlistList] = useState<SetlistWithSongs[]>(setlists);
  const [savingSetlist, startSavingSetlist] = useTransition();
  const [setlistError, setSetlistError] = useState<string | null>(null);

  useEffect(() => {
    setSetlistList(setlists);
  }, [setlists]);

  const toggleSongSelection = (id: string) => {
    if (selectedSongIds.includes(id)) {
      setSelectedSongIds(selectedSongIds.filter((sId) => sId !== id));
    } else {
      setSelectedSongIds([...selectedSongIds, id]);
    }
  };

  const handleSaveSetlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!setName || selectedSongIds.length === 0) return;
    setLoading(true);
    await createSetlist(setName, selectedSongIds);
    setLoading(false);
    setSetName('');
    setSelectedSongIds([]);
    setActiveTab('setlists');
  };

  const handleDragSetlistSongs = (result: DropResult) => {
  if (!result.destination) return;
  const updated = Array.from(editSongIds);
  const [moved] = updated.splice(result.source.index, 1);
  updated.splice(result.destination.index, 0, moved);
  setEditSongIds(updated);
};

  const handleRemoveSongFromEdit = (songId: string) => {
    setEditSongIds((prev) => prev.filter((id) => id !== songId));
  };

  const handleSaveEditedSetlist = (setlistId: string) => {
    setSetlistError(null);
    startSavingSetlist(async () => {
      const result = await updateSetlist(setlistId, editName, editSongIds);
      if (!result.ok) {
        setSetlistError(result.error ?? 'Failed to save setlist.');
        return;
      }

      // Optimistically sync local setlist state with the new order/removals
      const songLookup = new Map<string, Song>();
      setlistList.forEach((sl) =>
        sl.songs.forEach((item) => songLookup.set(item.song.id, item.song))
      );
      songList.forEach((s) => songLookup.set(s.id, s));

      setSetlistList((prev) =>
        prev.map((sl) =>
          sl.id === setlistId
            ? {
                ...sl,
                name: editName.trim(),
                songs: editSongIds
                  .map((id, orderIndex) => {
                    const song = songLookup.get(id);
                    return song ? { song, orderIndex } : null;
                  })
                  .filter((x): x is { song: Song; orderIndex: number } => x !== null),
              }
            : sl
        )
      );

      setEditingSetlistId(null);
    });
  };

  const [editingSetlistId, setEditingSetlistId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editSongIds, setEditSongIds] = useState<string[]>([]);
  
  const startEditing = (setlist: SetlistWithSongs) => {
    setEditingSetlistId(setlist.id);
    setEditName(setlist.name);
    setEditSongIds(setlist.songs.map((s) => s.song.id));
  };
  
  const moveSongOrder = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= editSongIds.length) return;
    const updated = [...editSongIds];
    const [movedItem] = updated.splice(index, 1);
    updated.splice(newIndex, 0, movedItem);
    setEditSongIds(updated);
  };

  const [songList, setSongList] = useState<Song[]>(songs);

  return (
    <div className="w-full max-w-4xl bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      {/* Tab Navigation Header */}
      <div className="flex border-b border-gray-200 pb-4 mb-6 justify-between items-center flex-wrap gap-4">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('library')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === 'library'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Song Library ({songList.length})
          </button>
          <button
            onClick={() => setActiveTab('setlists')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              activeTab === 'setlists'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Saved Setlists ({setlists.length})
          </button>
        </div>

        <button
          onClick={() => setActiveTab('builder')}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg shadow-sm transition"
        >
          + Build New Setlist
        </button>
      </div>

      {/* TAB 1: SONG LIBRARY */}
      {activeTab === 'library' && (
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">All Saved Songs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {songList.map((song) => (
              <div
                key={song.id}
                onClick={() => onSelectSong(song.id)}
                className="border border-gray-200 hover:border-blue-400 hover:shadow-md p-4 rounded-xl cursor-pointer transition flex justify-between items-center gap-3 bg-gray-50/50"
              >
                <div className="min-w-0">
                  <h3 className="font-bold text-gray-900 truncate">{song.title}</h3>
                  <p className="text-xs text-gray-500 truncate">{song.artist}</p>
                </div>
                <div
                  className="flex items-center gap-2 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="text-xs font-semibold px-2.5 py-1 bg-white border border-gray-200 rounded-md text-gray-700 shadow-2xs">
                    Key: {song.originalKey}
                  </span>
                  <DeleteSongButton
                    songId={song.id}
                    songTitle={song.title}
                    onDeleted={(deletedId) => {
                      setSongList((prev) => prev.filter((s) => s.id !== deletedId));
                      setSelectedSongIds((prev) => prev.filter((id) => id !== deletedId));
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

{/* TAB 2: SAVED SETLISTS */}
      {activeTab === 'setlists' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-gray-800">Practice & Service Setlists</h2>
          {setlistList.length === 0 ? (
            <p className="text-sm text-gray-500 italic">
              No setlists created yet. Click &quot;+ Build New Setlist&quot; to get started!
            </p>
          ) : (
            setlistList.map((setlist) => {
              const isEditing = editingSetlistId === setlist.id;
              const songMap = new Map(setlist.songs.map((item) => [item.song.id, item.song]));

              return (
                <div
                  key={setlist.id}
                  className="border border-gray-200 rounded-xl p-5 bg-gray-50/30"
                >
                  <div className="flex justify-between items-center gap-3 mb-3 flex-wrap">
                    {isEditing ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm font-bold text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    ) : (
                      <div>
                        <h3 className="font-bold text-gray-900 text-base">{setlist.name}</h3>
                        <p className="text-xs text-gray-400">
                          Created {new Date(setlist.date).toLocaleDateString()}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            disabled={savingSetlist}
                            onClick={() => handleSaveEditedSetlist(setlist.id)}
                            className="text-xs font-semibold px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50"
                          >
                            {savingSetlist ? 'Saving…' : 'Save Order'}
                          </button>
                          <button
                            type="button"
                            disabled={savingSetlist}
                            onClick={() => {
                              setEditingSetlistId(null);
                              setSetlistError(null);
                            }}
                            className="text-xs font-semibold px-3 py-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSetlistError(null);
                            startEditing(setlist);
                          }}
                          className="text-xs font-semibold px-3 py-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg transition"
                        >
                          Edit Lineup
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={async () => {
                          await deleteSetlist(setlist.id);
                          setSetlistList((prev) => prev.filter((s) => s.id !== setlist.id));
                        }}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold px-3 py-1 bg-red-50 hover:bg-red-100 rounded-lg transition"
                      >
                        Delete Setlist
                      </button>
                    </div>
                  </div>

                  {setlistError && isEditing && (
                    <p className="text-xs text-red-600 mb-2">{setlistError}</p>
                  )}

                  {isEditing ? (
                    <DragDropContext onDragEnd={handleDragSetlistSongs}>
                      <Droppable droppableId={`setlist-${setlist.id}`}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className="space-y-2"
                          >
                            {editSongIds.length === 0 ? (
                              <p className="text-xs text-gray-400 italic py-2">
                                All songs removed. Save to keep an empty setlist or Cancel to restore.
                              </p>
                            ) : (
                              editSongIds.map((songId, idx) => {
                                const song = songMap.get(songId);
                                if (!song) return null;
                                return (
                                  <Draggable
                                    key={songId}
                                    draggableId={`${setlist.id}-${songId}`}
                                    index={idx}
                                  >
                                    {(dragProvided) => (
                                      <div
                                        ref={dragProvided.innerRef}
                                        {...dragProvided.draggableProps}
                                        className="flex justify-between items-center bg-white p-3 rounded-lg border border-blue-200 shadow-2xs"
                                      >
                                        <div className="flex items-center space-x-3">
                                          <span
                                            {...dragProvided.dragHandleProps}
                                            className="text-gray-400 hover:text-gray-700 cursor-grab select-none"
                                            title="Drag to reorder"
                                          >
                                            ⠿
                                          </span>
                                          <span className="text-xs font-bold text-gray-400 w-4">
                                            {idx + 1}.
                                          </span>
                                          <span className="font-medium text-gray-800 text-sm">
                                            {song.title}
                                          </span>
                                          <span className="text-xs text-gray-500">
                                            ({song.artist})
                                          </span>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => handleRemoveSongFromEdit(songId)}
                                          className="text-xs font-semibold text-red-600 hover:bg-red-50 px-2.5 py-1 rounded-md border border-red-200 transition"
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    )}
                                  </Draggable>
                                );
                              })
                            )}
                            {provided.placeholder}
                          </div>
                        )}
                      </Droppable>
                    </DragDropContext>
                  ) : (
                    <div className="space-y-2">
                      {setlist.songs.map((item, idx) => (
                        <div
                          key={item.song.id}
                          onClick={() => onSelectSong(item.song.id)}
                          className="flex justify-between items-center bg-white p-3 rounded-lg border border-gray-200 hover:border-blue-400 cursor-pointer transition shadow-2xs"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-xs font-bold text-gray-400 w-4">{idx + 1}.</span>
                            <span className="font-medium text-gray-800 text-sm">
                              {item.song.title}
                            </span>
                            <span className="text-xs text-gray-500">({item.song.artist})</span>
                          </div>
                          <span className="text-xs font-semibold px-2 py-0.5 bg-gray-100 rounded text-gray-600">
                            {item.song.originalKey}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3: SETLIST BUILDER */}
      {activeTab === 'builder' && (
        <form onSubmit={handleSaveSetlist} className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800 mb-1">Create New Setlist</h2>
            <p className="text-xs text-gray-500 mb-4">Give your setlist a name and check off the songs you want to include in order.</p>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Setlist Name (e.g. Sunday Morning Service)
            </label>
            <input
              type="text"
              required
              value={setName}
              onChange={(e) => setSetName(e.target.value)}
              placeholder="e.g. Youth Group Worship"
              className="w-full sm:w-96 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
              Select Songs ({selectedSongIds.length} selected)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto p-2 border border-gray-200 rounded-xl bg-gray-50">
              {songList.map((song) => {
                const isSelected = selectedSongIds.includes(song.id);
                return (
                  <div
                    key={song.id}
                    onClick={() => toggleSongSelection(song.id)}
                    className={`p-3 rounded-lg border cursor-pointer transition flex justify-between items-center ${
                      isSelected
                        ? 'bg-blue-50 border-blue-400 shadow-2xs'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <h4 className={`text-sm font-bold ${isSelected ? 'text-blue-900' : 'text-gray-800'}`}>
                        {song.title}
                      </h4>
                      <span className="text-xs text-gray-500">{song.artist}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}} // handled by parent div click
                      className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setActiveTab('library')}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || selectedSongIds.length === 0 || !setName}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium shadow transition disabled:opacity-50"
            >
              {loading ? 'Saving Setlist...' : 'Save Setlist'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

