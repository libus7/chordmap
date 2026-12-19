// app/setlists/[id]/edit/SongPickerModal.tsx
'use client'

import { useState } from 'react'

interface LibrarySong {
  id: string
  title: string
  artist?: string | null
  originalKey?: string
}

export default function SongPickerModal({
  isOpen,
  onClose,
  availableSongs,
  onAddSong,
}: {
  isOpen: boolean
  onClose: () => void
  availableSongs: LibrarySong[]
  onAddSong: (song: LibrarySong) => void
}) {
  const [search, setSearch] = useState('')

  if (!isOpen) return null

  const filteredSongs = availableSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(search.toLowerCase()) ||
      song.artist?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full overflow-hidden flex flex-col max-h-[80vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Add Songs from Library</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-sm font-medium px-2 py-1 rounded-md"
          >
            ✕
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <input
            type="text"
            placeholder="Search by title or artist..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Song List */}
        <div className="overflow-y-auto p-4 space-y-2 flex-1">
          {filteredSongs.length === 0 ? (
            <p className="text-center text-gray-500 py-8 text-sm">No matching songs found.</p>
          ) : (
            filteredSongs.map((song) => (
              <div
                key={song.id}
                className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors shadow-xs"
              >
                <div>
                  <h4 className="font-medium text-gray-900 text-sm">{song.title}</h4>
                  <p className="text-xs text-gray-500">{song.artist || 'Unknown Artist'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddSong(song)
                  }}
                  className="px-3 py-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white text-xs font-medium rounded-md transition-colors"
                >
                  + Add
                </button>
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-lg"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}