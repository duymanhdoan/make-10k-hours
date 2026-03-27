'use client'

import { createNote, deleteNote } from './note-actions'
import { Button } from '@/components/ui/button'
import { Plus, Pin, Trash2, FileText } from 'lucide-react'
import Link from 'next/link'
import { useTransition } from 'react'

interface Note {
  id: string
  title: string
  is_pinned: boolean
  folder_id: string | null
  updated_at: string
}

interface Folder {
  id: string
  name: string
  parent_id: string | null
}

export function NotesListClient({
  notes,
  folders: _folders,
}: {
  notes: Note[]
  folders: Folder[]
}) {
  const [pending, startTransition] = useTransition()

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button
          size="sm"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const result = await createNote()
              if (result.id) {
                window.location.href = `/notes/${result.id}`
              }
            })
          }
        >
          <Plus className="size-4 mr-1" />
          New Note
        </Button>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="size-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No notes yet. Create your first note.</p>
        </div>
      ) : (
        <div className="divide-y">
          {notes.map((note) => (
            <div
              key={note.id}
              className="flex items-center gap-3 py-3 px-2 hover:bg-muted/50 rounded"
            >
              <Link
                href={`/notes/${note.id}`}
                className="flex-1 flex items-center gap-2"
              >
                {note.is_pinned && <Pin className="size-3 text-yellow-500" />}
                <span className="text-sm font-medium">{note.title}</span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {new Date(note.updated_at).toLocaleDateString()}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="size-7"
                onClick={() => {
                  if (confirm('Delete this note?')) {
                    startTransition(async () => {
                      await deleteNote(note.id)
                    })
                  }
                }}
              >
                <Trash2 className="size-3" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
