import { useEffect, useRef } from 'react'

interface IUseDismissOnOutsidePayload {
  isOpen: boolean
  onDismiss: () => void
}

export function useDismissOnOutside(payload: IUseDismissOnOutsidePayload) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { isOpen, onDismiss } = payload

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function dismissOnPointerDown(event: MouseEvent) {
      const container = containerRef.current
      if (container !== null && event.target instanceof Node && container.contains(event.target)) {
        return
      }
      onDismiss()
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onDismiss()
      }
    }

    document.addEventListener('mousedown', dismissOnPointerDown)
    document.addEventListener('keydown', dismissOnEscape)

    return () => {
      document.removeEventListener('mousedown', dismissOnPointerDown)
      document.removeEventListener('keydown', dismissOnEscape)
    }
  }, [isOpen, onDismiss])

  return containerRef
}
