import { useEffect } from 'react'
import type { IInboxNavItem } from './inbox.interfaces'

const NEXT_KEYS = ['j', 'ArrowDown']
const PREVIOUS_KEYS = ['k', 'ArrowUp']
const OPEN_KEY = 'Enter'
const TYPING_TAGS = ['INPUT', 'TEXTAREA', 'SELECT']

const STEP_FORWARD = 1
const STEP_BACKWARD = -1
const STEP_NONE = 0

interface IUseInboxKeyboardNavPayload {
  tickets: readonly IInboxNavItem[]
  selectedId: string
  onSelect: (ticketId: string) => void
  onOpen: (ticketId: string) => void
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }
  return TYPING_TAGS.includes(target.tagName) || target.isContentEditable
}

function stepOfKey(key: string) {
  if (NEXT_KEYS.includes(key)) {
    return STEP_FORWARD
  }
  if (PREVIOUS_KEYS.includes(key)) {
    return STEP_BACKWARD
  }
  return STEP_NONE
}

export function useInboxKeyboardNav(payload: IUseInboxKeyboardNavPayload) {
  const { tickets, selectedId, onSelect, onOpen } = payload

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (tickets.length === 0 || isTypingTarget(event.target)) {
        return
      }

      if (event.key === OPEN_KEY && selectedId !== '') {
        onOpen(selectedId)
        return
      }

      const step = stepOfKey(event.key)
      if (step === STEP_NONE) {
        return
      }

      event.preventDefault()
      const current = tickets.findIndex((ticket) => ticket.id === selectedId)
      const target = Math.min(Math.max(current + step, 0), tickets.length - 1)
      const next = tickets[target]
      if (next !== undefined) {
        onSelect(next.id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [tickets, selectedId, onSelect, onOpen])
}
