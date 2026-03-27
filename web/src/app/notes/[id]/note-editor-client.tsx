'use client'

import { updateNote } from '@/app/notes/note-actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Pin, PinOff, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useCallback, useRef, useState, useTransition } from 'react'

export function NoteEditorClient({
  noteId,
  initialTitle,
  initialContent,
  isPinned,
}: {
  noteId: string
  initialTitle: string
  initialContent: string
  isPinned: boolean
}) {
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [pinned, setPinned] = useState(isPinned)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle')
  const [pending, startTransition] = useTransition()
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const autoSave = useCallback(
    (updates: { title?: string; content_text?: string }) => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(async () => {
        setSaveStatus('saving')
        await updateNote(noteId, updates)
        setSaveStatus('saved')
        setTimeout(() => setSaveStatus('idle'), 2000)
      }, 1500)
    },
    [noteId]
  )

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Link href="/notes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="size-4" />
          </Button>
        </Link>
        <Input
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            autoSave({ title: e.target.value })
          }}
          className="text-lg font-semibold border-none shadow-none focus-visible:ring-0 px-0"
          placeholder="Untitled"
        />
        <Button
          variant="ghost"
          size="icon"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              const newPinned = !pinned
              setPinned(newPinned)
              await updateNote(noteId, { is_pinned: newPinned })
            })
          }
        >
          {pinned ? (
            <Pin className="size-4 text-yellow-500" />
          ) : (
            <PinOff className="size-4" />
          )}
        </Button>
        {saveStatus !== 'idle' && (
          <span className="text-xs text-muted-foreground">
            {saveStatus === 'saving' ? 'Saving...' : 'Saved'}
          </span>
        )}
      </div>
      <textarea
        value={content}
        onChange={(e) => {
          setContent(e.target.value)
          autoSave({ content_text: e.target.value })
        }}
        className="w-full min-h-[60vh] bg-background border rounded-md p-4 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-ring"
        placeholder="Start writing..."
      />
    </div>
  )
}
