'use client'

import { useState, useTransition } from 'react'
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd'
import { updateSetlist } from '@/app/setlist-actions'

export type SetlistSongInput = {
  songId: string;
  position: number;
  // add any other fields EditSetlistModal passes (e.g., capo, key, notes)
};
interface Song {
  id: string
  title: string
  artist?: string | null
  key?: string | null
}

interface SetlistSongItem {
  id: string // SetlistSong ID or temporary client ID
  songId: string
  song: Song
  customTitle?: string | null
}

interface EditSetlistModalProps {
  isOpen: boolean
  onClose: () => void
  setlist: {
    id: string
    name: string
    songs: SetlistSongItem[]
  }
  availableLibrarySongs: Song[]
}

export default function EditSetlistModal({
  isOpen,
  onClose,
  setlist,
  availableLibrarySongs,
}: EditSetlistModalProps) {
  const [name, setName] = useState(setlist.name)
  const [songs, setSongs] = useState<SetlistSongItem[]>(setlist.songs)
  const [isAddingSong, setIsAddingSong] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [isPending, startTransition] = useTransition()

  if (!isOpen) return null

  // Reorder songs on drag completion
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return
    const reordered = Array.from(songs)
    const [moved] = reordered.splice(result.source.index, 1)
    reordered.splice(result.destination.index, 0, moved)
    setSongs(reordered)
  }

  // Handle custom title update per song
  const handleCustomTitleChange = (index: number, newTitle: string) => {
    const updated = [...songs]
    updated[index] = {
      ...updated[index],
      customTitle: newTitle.trim() === '' ? null : newTitle,
    }
    setSongs(updated)
  }

  // Remove a song from the draft list
  const handleRemoveSong = (index: number) => {
    setSongs((prev) => prev.filter((_, i) => i !== index))
  }

  // Add a song from the library selector
  const handleAddSong = (librarySong: Song) => {
    setSongs((prev) => [
      ...prev,
      {
        id: `temp-${Date.now()}-${librarySong.id}`,
        songId: librarySong.id,
        song: librarySong,
        customTitle: null,
      },
    ])
    setIsAddingSong(false)
    setSearchQuery('')
  }

  // Filter available library songs for the inline picker
  const filteredLibrary = availableLibrarySongs.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.artist && s.artist.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  // Save changes via the server action
  const handleSave = () => {
    if (!name.trim()) return

    const songIds = songs.map((s) => s.songId);

    startTransition(async () => {
      await updateSetlist(setlist.id, name.trim(), songIds)
      onClose()
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden flex flex-col max-h-[90vh] border border-gray-100">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Edit Setlist</h2>
            <p className="text-xs text-gray-500">Reorder songs, edit names, or add new tracks</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg transition-colors text-lg"
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Setlist Name Field */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
              Setlist Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sunday Morning Worship"
              className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Songs List */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Songs ({songs.length})
              </label>
              <button
                type="button"
                onClick={() => setIsAddingSong(!isAddingSong)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
              >
                {isAddingSong ? 'Close Picker' : '+ Add Songs'}
              </button>
            </div>

            {/* Inline Library Song Picker Dropdown */}
            {isAddingSong && (
              <div className="mb-4 p-3 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search library by song title or artist..."
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
                <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
                  {filteredLibrary.length === 0 ? (
                    <p className="text-xs text-gray-400 p-2 text-center">No matching songs found in library.</p>
                  ) : (
                    filteredLibrary.map((song) => (
                      <div
                        key={song.id}
                        className="flex items-center justify-between p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-gray-200 text-xs"
                      >
                        <div>
                          <span className="font-semibold text-gray-800">{song.title}</span>
                          {song.artist && (
                            <span className="text-gray-400 ml-2">({song.artist})</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddSong(song)}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md text-xs transition-colors"
                        >
                          Add
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Drag & Drop Song List */}
            {songs.length === 0 ? (
              <div className="text-center py-8 border-2 border-dashed border-gray-200 rounded-xl">
                <p className="text-xs text-gray-400">No songs in this setlist yet.</p>
              </div>
            ) : (
              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="setlist-songs">
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className="space-y-2"
                    >
                      {songs.map((item, index) => (
                        <Draggable
                          key={item.id}
                          draggableId={item.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              className={`flex items-center gap-3 p-3 bg-white border rounded-xl shadow-2xs transition-all ${
                                snapshot.isDragging
                                  ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-md'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              {/* Drag Handle Icon */}
                              <div
                                {...provided.dragHandleProps}
                                className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing px-1"
                                title="Drag to reorder"
                              >
                                ⠿
                              </div>

                              {/* Order Number */}
                              <span className="text-xs font-mono font-semibold text-gray-400 w-5 text-center">
                                {index + 1}
                              </span>

                              {/* Editable Display Title & Song Info */}
                              <div className="flex-1 min-w-0 space-y-0.5">
                                <input
                                  type="text"
                                  value={item.customTitle ?? item.song.title}
                                  onChange={(e) =>
                                    handleCustomTitleChange(index, e.target.value)
                                  }
                                  placeholder={item.song.title}
                                  className="w-full text-sm font-bold text-gray-900 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-500 focus:bg-gray-50/50 focus:outline-none px-1 rounded transition-colors"
                                />
                                <div className="flex items-center gap-2 text-xs text-gray-400 px-1">
                                  {item.song.artist && <span>{item.song.artist}</span>}
                                  {item.song.key && (
                                    <span className="bg-gray-100 text-gray-600 px-1.5 py-0.2 rounded font-mono text-[10px]">
                                      Key: {item.song.key}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Remove Song Button */}
                              <button
                                type="button"
                                onClick={() => handleRemoveSong(index)}
                                className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg transition-colors text-sm"
                                title="Remove song"
                              >
                                ✕
                              </button>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-semibold rounded-xl transition-colors shadow-2xs"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isPending || !name.trim()}
            onClick={handleSave}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-2xs disabled:opacity-50"
          >
            {isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

      </div>
    </div>
  )
}