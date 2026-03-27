'use client'

import { updateTask, deleteTask } from '@/app/projects/[id]/task-actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import type { Task } from '@/lib/types/task'
import { STATUS_CONFIG } from '@/lib/types/task'
import { Trash2 } from 'lucide-react'
import { useActionState, useTransition } from 'react'

export function TaskDetailSheet({
  task,
  projectId,
  onClose,
}: {
  task: Task | null
  projectId: string
  onClose: () => void
}) {
  const [deletePending, startDeleteTransition] = useTransition()

  function editAction(
    _prev: { error?: string; success?: boolean } | null,
    formData: FormData
  ) {
    if (!task) return null
    return updateTask(task.id, projectId, formData)
  }

  const [state, action, pending] = useActionState(editAction, null)

  if (state?.success) {
    onClose()
  }

  return (
    <Sheet open={!!task} onOpenChange={(open) => !open && onClose()}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            Edit Task
            {task && (
              <span className="text-xs font-normal text-muted-foreground">
                {STATUS_CONFIG[task.status].label}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>
        {task && (
          <form action={action} className="grid gap-4 mt-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                name="title"
                defaultValue={task.title}
                required
                maxLength={200}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <textarea
                id="edit-description"
                name="description"
                defaultValue={task.description ?? ''}
                maxLength={2000}
                rows={3}
                className="flex w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-priority">Priority</Label>
                <select
                  id="edit-priority"
                  name="priority"
                  defaultValue={task.priority}
                  className="h-9 rounded-md border bg-background px-3 text-sm"
                >
                  <option value="critical">Critical</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-estimated">Est. Minutes</Label>
                <Input
                  id="edit-estimated"
                  name="estimated_minutes"
                  type="number"
                  defaultValue={task.estimated_minutes ?? ''}
                  min={1}
                  max={9999}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-due">Due Date</Label>
              <Input
                id="edit-due"
                name="due_date"
                type="date"
                defaultValue={
                  task.due_date
                    ? new Date(task.due_date).toISOString().split('T')[0]
                    : ''
                }
              />
            </div>
            {state?.error && (
              <p className="text-sm text-destructive">{state.error}</p>
            )}
            <div className="flex gap-2">
              <Button type="submit" disabled={pending} className="flex-1">
                {pending ? 'Saving...' : 'Save'}
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="icon"
                disabled={deletePending}
                onClick={() => {
                  if (confirm('Delete this task?')) {
                    startDeleteTransition(async () => {
                      await deleteTask(task.id, projectId)
                      onClose()
                    })
                  }
                }}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  )
}
