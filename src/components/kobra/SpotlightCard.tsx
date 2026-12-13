import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { motion } from 'framer-motion'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  spotlightColor?: string
  delay?: number
}

/**
 * Studio-grade white card with Framer Motion scroll entrance,
 * spring hover lift, and subtle cursor-tracking light sheen.
 */
export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(2, 132, 199, 0.07)',
  delay = 0,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 360, damping: 24 } }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`studio-card group relative overflow-hidden rounded-[22px] ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(400px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 48%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
