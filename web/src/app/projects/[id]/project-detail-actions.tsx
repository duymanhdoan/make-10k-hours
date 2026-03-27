'use client'

import { deleteProject, toggleArchiveProject } from '@/app/projects/project-actions'
import { Button } from '@/components/ui/button'
import { Archive, ArchiveRestore, Trash2 } from 'lucide-react'
import { useTransition } from 'react'

export function ProjectActions({
  projectId,
  isArchived,
}: {
  projectId: string
  isArchived: boolean
}) {
  const [pending, startTransition] = useTransition()

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            await toggleArchiveProject(projectId, !isArchived)
          })
        }
      >
        {isArchived ? (
          <ArchiveRestore className="size-4 mr-1" />
        ) : (
          <Archive className="size-4 mr-1" />
        )}
        {isArchived ? 'Unarchive' : 'Archive'}
      </Button>
      <Button
        variant="destructive"
        size="sm"
        disabled={pending}
        onClick={() => {
          if (confirm('Delete this project and all its tasks/sessions?')) {
            startTransition(async () => { await deleteProject(projectId) })
          }
        }}
      >
        <Trash2 className="size-4 mr-1" />
        Delete
      </Button>
    </div>
  )
}
