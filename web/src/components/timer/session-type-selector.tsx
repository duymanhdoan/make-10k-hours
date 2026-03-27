'use client'

import { Button } from '@/components/ui/button'
import type { SessionType } from '@/hooks/use-timer'

const SESSION_TYPES: { type: SessionType; label: string }[] = [
  { type: 'pomodoro', label: 'Pomodoro' },
  { type: 'short_break', label: 'Short Break' },
  { type: 'long_break', label: 'Long Break' },
  { type: 'deep_focus', label: 'Deep Focus' },
]

export function SessionTypeSelector({
  selected,
  onSelect,
  disabled,
}: {
  selected: SessionType
  onSelect: (type: SessionType) => void
  disabled: boolean
}) {
  return (
    <div className="flex gap-2 flex-wrap justify-center">
      {SESSION_TYPES.map(({ type, label }) => (
        <Button
          key={type}
          variant={selected === type ? 'default' : 'outline'}
          size="sm"
          disabled={disabled}
          onClick={() => onSelect(type)}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}
