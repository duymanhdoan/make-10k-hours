'use client'

import { createProject } from '@/app/projects/project-actions'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PROJECT_COLORS } from '@/lib/validations/project-schema'
import { Plus } from 'lucide-react'
import { useActionState, useState } from 'react'

function createAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData
) {
  return createProject(formData)
}

export function CreateProjectDialog() {
  const [open, setOpen] = useState(false)
  const [selectedColor, setSelectedColor] = useState<string>(PROJECT_COLORS[0])
  const [state, action, pending] = useActionState(createAction, null)

  // Close dialog on success
  if (state?.success && open) {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={
        <Button>
          <Plus className="size-4 mr-1" />
          New Project
        </Button>
      } />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Project</DialogTitle>
        </DialogHeader>
        <form action={action} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required maxLength={100} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Input id="description" name="description" maxLength={500} />
          </div>
          <div className="grid gap-2">
            <Label>Color</Label>
            <input type="hidden" name="color" value={selectedColor} />
            <div className="flex flex-wrap gap-2">
              {PROJECT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  className={`size-7 rounded-full border-2 transition-all ${
                    selectedColor === color
                      ? 'border-white scale-110'
                      : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                />
              ))}
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="target_hours">Target Hours</Label>
            <Input
              id="target_hours"
              name="target_hours"
              type="number"
              defaultValue={10000}
              min={1}
              max={100000}
            />
          </div>
          {state?.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          <Button type="submit" disabled={pending}>
            {pending ? 'Creating...' : 'Create Project'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
