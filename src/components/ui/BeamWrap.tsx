import type { ReactNode } from 'react'
import { BorderBeam, type BorderBeamColorVariant } from 'border-beam'

type BeamWrapProps = {
  children: ReactNode
  colorVariant?: BorderBeamColorVariant
  className?: string
}

/**
 * Wraps pill buttons with a vivid, clearly visible BorderBeam animation
 * tuned for crisp visibility on a light/white studio canvas.
 */
export function BeamWrap({
  children,
  colorVariant = 'colorful',
  className = '',
}: BeamWrapProps) {
  return (
    <BorderBeam
      size="sm"
      colorVariant={colorVariant}
      theme="dark"
      strength={1}
      brightness={2.0}
      saturation={1.6}
      borderRadius={9999}
      className={`inline-flex rounded-full ${className}`}
      css={`
        [data-beam="{id}"]::before {
          padding: 2px;
        }
      `}
    >
      {children}
    </BorderBeam>
  )
}

