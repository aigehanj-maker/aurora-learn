import { motion } from 'motion/react'
import { useStudio } from '@/context/StudioContext'

export function AuroraBackground() {
  const { appSettings, isReducedMotion } = useStudio()

  const opacityScale =
    appSettings.auroraIntensity === 'subtle'
      ? 0.55
      : appSettings.auroraIntensity === 'vivid'
        ? 1.25
        : 0.9

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ opacity: Math.min(opacityScale, 1) }}
      aria-hidden="true"
    >
      {/* Top-left Primary Violet / Lavender Orb */}
      <motion.div
        className="absolute -left-28 -top-28 h-[420px] w-[420px] rounded-full blur-[110px] bg-[#DDD6FE] dark:bg-[#7C3AED]/30"
        animate={
          isReducedMotion
            ? undefined
            : { x: [0, 35, 0], y: [0, 22, 0], scale: [1, 1.07, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top-right Cyan / Sky Blue Orb */}
      <motion.div
        className="absolute -right-24 top-12 h-[380px] w-[380px] rounded-full blur-[110px] bg-[#BAE6FE] dark:bg-[#22D3EE]/20"
        animate={
          isReducedMotion
            ? undefined
            : { x: [0, -30, 0], y: [0, 32, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom-center Pink / Mint Aurora Wash */}
      <motion.div
        className="absolute bottom-[-120px] left-1/3 h-[360px] w-[480px] rounded-full blur-[120px] bg-[#FBCFE8]/85 dark:bg-[#EC4899]/20"
        animate={
          isReducedMotion
            ? undefined
            : { x: [0, -40, 20, 0], y: [0, -24, 0] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Light mode mint accent or dark mode gold whisper */}
      <div className="absolute right-1/4 bottom-24 h-64 w-64 rounded-full blur-[110px] bg-[#BBF7D0]/80 dark:bg-[#FBBF24]/10" />
    </div>
  )
}
