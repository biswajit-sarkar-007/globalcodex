import { useCallback, useEffect } from 'react'
import { preloadSounds, useSound, useSoundEnabled } from 'react-sounds'

export function useUiSound() {
  const [enabled, setEnabled] = useSoundEnabled()
  const { play: playButtonMedium } = useSound('ui/button_medium', { volume: 0.45 })
  const { play: playButtonSoft } = useSound('ui/button_soft', { volume: 0.35 })

  useEffect(() => {
    preloadSounds(['ui/button_medium', 'ui/button_soft'])
  }, [])

  const playClick = useCallback(() => {
    if (!enabled) return
    try {
      void playButtonMedium()
    } catch {
      // Ignore audio errors if browser blocks autoplay before gesture
    }
  }, [enabled, playButtonMedium])

  const playTab = useCallback(() => {
    if (!enabled) return
    try {
      void playButtonMedium()
    } catch {
      // Ignore audio errors
    }
  }, [enabled, playButtonMedium])

  const playSoft = useCallback(() => {
    if (!enabled) return
    try {
      void playButtonSoft()
    } catch {
      // Ignore audio errors
    }
  }, [enabled, playButtonSoft])

  return {
    soundEnabled: enabled,
    setSoundEnabled: setEnabled,
    playClick,
    playTab,
    playSoft,
  }
}
