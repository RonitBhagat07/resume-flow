import { useEffect, useRef } from 'react'
import { toast } from 'react-hot-toast'

export function useAutoSave(
  data: any,
  onSave: () => Promise<void>,
  debounceMs: number = 2000
) {
  const timeoutRef = useRef<NodeJS.Timeout>()
  const isAutoSavingRef = useRef(false)

  useEffect(() => {
    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Set new timeout for auto-save
    timeoutRef.current = setTimeout(async () => {
      if (isAutoSavingRef.current) return

      try {
        isAutoSavingRef.current = true
        await onSave()
        isAutoSavingRef.current = false
      } catch (error) {
        console.error('Auto-save failed:', error)
        isAutoSavingRef.current = false
      }
    }, debounceMs)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [data, onSave, debounceMs])
}
