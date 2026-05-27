import { useEffect, useCallback } from 'react'

type ShortcutHandler = (e: KeyboardEvent) => void

interface Shortcut {
  key: string
  meta?: boolean
  ctrl?: boolean
  shift?: boolean
  handler: ShortcutHandler
  enabled?: boolean
}

const registeredShortcuts = new Map<string, ShortcutHandler>()

export function useKeyboardShortcuts(shortcuts: Shortcut[]) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        if (shortcut.enabled === false) continue

        const metaMatch = shortcut.meta ? e.metaKey : true
        const ctrlMatch = shortcut.ctrl ? e.ctrlKey : true
        const shiftMatch = shortcut.shift ? e.shiftKey : true
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase()

        if ((shortcut.meta || shortcut.ctrl) && metaMatch && ctrlMatch && keyMatch && !e.repeat) {
          if (!shiftMatch) continue
          e.preventDefault()
          shortcut.handler(e)
          return
        }

        if (metaMatch && ctrlMatch && keyMatch && !e.repeat) {
          e.preventDefault()
          shortcut.handler(e)
          return
        }
      }
    },
    [shortcuts]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}

export function useGlobalShortcut(
  key: string,
  handler: ShortcutHandler,
  options?: { meta?: boolean; ctrl?: boolean; enabled?: boolean }
) {
  useEffect(() => {
    if (options?.enabled === false) return

    const onKeyDown = (e: KeyboardEvent) => {
      const meta = options?.meta ?? true
      const ctrl = options?.ctrl ?? false

      if (meta && !e.metaKey && !e.ctrlKey) return
      if (ctrl && !e.ctrlKey) return
      if (e.key.toLowerCase() !== key.toLowerCase()) return
      if (e.repeat) return

      e.preventDefault()
      handler(e)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [key, handler, options?.meta, options?.ctrl, options?.enabled])
}
