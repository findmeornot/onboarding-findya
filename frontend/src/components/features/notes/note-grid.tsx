import { AnimatePresence } from 'framer-motion'
import { NoteCard } from './note-card'
import type { Note } from '@/types/note'

interface NoteGridProps {
  notes: Array<Note>
  onEdit: (note: Note) => void
  onDelete: (id: number) => void
  onView: (note: Note) => void
}

export function NoteGrid({ notes, onEdit, onDelete, onView }: NoteGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
      <AnimatePresence mode="popLayout">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
