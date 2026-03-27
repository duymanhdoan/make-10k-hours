'use client'

import { updateProfile } from './profile-actions'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useActionState } from 'react'

type ProfileFormProps = {
  defaultValues: {
    displayName: string
    timezone: string
  }
}

function profileAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData
) {
  return updateProfile(formData)
}

export function ProfileForm({ defaultValues }: ProfileFormProps) {
  const [state, action, pending] = useActionState(profileAction, null)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={action} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="displayName">Display name</Label>
            <Input
              id="displayName"
              name="displayName"
              defaultValue={defaultValues.displayName}
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="timezone">Timezone</Label>
            <Input
              id="timezone"
              name="timezone"
              defaultValue={defaultValues.timezone}
              required
            />
          </div>
          {state?.error && (
            <p className="text-sm text-destructive">{state.error}</p>
          )}
          {state?.success && (
            <p className="text-sm text-green-500">Profile updated</p>
          )}
          <Button type="submit" disabled={pending}>
            {pending ? 'Saving...' : 'Save changes'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
