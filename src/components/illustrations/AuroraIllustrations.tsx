import { motion } from 'motion/react'
import { useStudio } from '@/context/StudioContext'

interface IllustrationProps {
  className?: string
}

/**
 * Artistic 3D-style Hero Illustration: Floating Aurora Studio with levitating book,
 * glowing holographic prism, orbiting spheres, and stylus.
 */
export function HeroAuroraStudioSvg({ className = 'w-full h-auto' }: IllustrationProps) {
  const { isReducedMotion } = useStudio()

  return (
    <svg
      viewBox="0 0 480 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="glassSlab" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="bookLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="bookRight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="goldOrb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="prismFaceA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="prismFaceB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EC4899" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* Ambient radial halo */}
      <circle cx="245" cy="170" r="155" fill="url(#heroGlow)" />

      {/* Orbital paths */}
      <ellipse
        cx="245"
        cy="178"
        rx="178"
        ry="62"
        transform="rotate(-14 245 178)"
        stroke="#22D3EE"
        strokeOpacity="0.32"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <ellipse
        cx="245"
        cy="178"
        rx="145"
        ry="48"
        transform="rotate(16 245 178)"
        stroke="#EC4899"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />

      {/* Base Isometric Floating Glass Desk */}
      <g transform="translate(80, 195)">
        <path
          d="M165 0 L330 58 L165 116 L0 58 Z"
          fill="url(#glassSlab)"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M0 58 L165 116 L165 130 L0 72 Z"
          fill="#7C3AED"
          fillOpacity="0.35"
        />
        <path
          d="M330 58 L165 116 L165 130 L330 72 Z"
          fill="#22D3EE"
          fillOpacity="0.25"
        />
      </g>

      {/* Levitating 3D Open Book */}
      <motion.g
        animate={isReducedMotion ? undefined : { y: [-6, 6, -6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Book shadow */}
        <ellipse cx="245" cy="236" rx="74" ry="18" fill="#0B1020" fillOpacity="0.25" />

        {/* Left Cover & Pages */}
        <path
          d="M244 198 L166 168 L176 112 L244 138 Z"
          fill="url(#bookLeft)"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <path
          d="M242 192 L173 165 L181 116 L242 140 Z"
          fill="#F8FAFC"
          fillOpacity="0.92"
        />
        {/* Page text lines */}
        <path d="M188 134 L228 149" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.55" />
        <path d="M186 144 L222 158" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M184 154 L215 166" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />

        {/* Right Cover & Pages */}
        <path
          d="M246 198 L324 168 L314 112 L246 138 Z"
          fill="url(#bookRight)"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <path
          d="M248 192 L317 165 L309 116 L248 140 Z"
          fill="#F8FAFC"
          fillOpacity="0.94"
        />
        <path d="M262 149 L302 134" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.65" />
        <path d="M262 158 L296 145" stroke="#7C3AED" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.5" />
        <path d="M262 167 L289 156" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />

        {/* Glowing Spine */}
        <line x1="245" y1="138" x2="245" y2="198" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      </motion.g>

      {/* Floating 3D Knowledge Prism */}
      <motion.g
        animate={isReducedMotion ? undefined : { y: [5, -7, 5], rotate: [0, 3, 0] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originX: '245px', originY: '82px' }}
      >
        <polygon
          points="245,36 286,78 245,108"
          fill="url(#prismFaceA)"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <polygon
          points="245,36 204,78 245,108"
          fill="url(#prismFaceB)"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        />
        <circle cx="245" cy="76" r="6" fill="#FBBF24" />
      </motion.g>

      {/* Floating Geometric Spheres & Capsules */}
      <motion.g
        animate={isReducedMotion ? undefined : { y: [-8, 5, -8] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="102" cy="130" r="20" fill="url(#goldOrb)" />
        <circle cx="96" cy="123" r="5" fill="#FFFFFF" fillOpacity="0.65" />
      </motion.g>

      <motion.g
        animate={isReducedMotion ? undefined : { y: [6, -6, 6] }}
        transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect
          x="352"
          y="96"
          width="54"
          height="54"
          rx="16"
          transform="rotate(14 379 123)"
          fill="#22D3EE"
          fillOpacity="0.22"
          stroke="#22D3EE"
          strokeWidth="1.8"
        />
        <circle cx="379" cy="123" r="10" fill="#EC4899" />
      </motion.g>

      {/* Floating Stars / Sparks */}
      <circle cx="145" cy="72" r="4" fill="#22D3EE" />
      <circle cx="340" cy="64" r="3.5" fill="#FBBF24" />
      <circle cx="404" cy="204" r="4" fill="#EC4899" />
      <circle cx="88" cy="212" r="3" fill="#A78BFA" />
    </svg>
  )
}

/**
 * 3D Floating Book & Orb for Empty Library / Lessons / Notes
 */
export function FloatingBookOrbSvg({ className = 'w-44 h-36' }: IllustrationProps) {
  const { isReducedMotion } = useStudio()
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="fbGrad1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
        <linearGradient id="fbGrad2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#FBBF24" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="146" rx="64" ry="12" fill="#7C3AED" fillOpacity="0.16" />
      <motion.g
        animate={isReducedMotion ? undefined : { y: [-4, 4, -4] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="44" y="54" width="132" height="72" rx="18" fill="url(#fbGrad1)" fillOpacity="0.2" stroke="#22D3EE" strokeOpacity="0.5" strokeWidth="1.5" />
        <path d="M110 118 L58 96 L64 56 L110 74 Z" fill="url(#fbGrad1)" />
        <path d="M110 118 L162 96 L156 56 L110 74 Z" fill="url(#fbGrad2)" />
        <path d="M110 112 L64 93 L69 60 L110 76 Z" fill="#FFFFFF" fillOpacity="0.9" />
        <path d="M110 112 L156 93 L151 60 L110 76 Z" fill="#FFFFFF" fillOpacity="0.94" />
        <circle cx="110" cy="36" r="14" fill="#FBBF24" fillOpacity="0.9" />
        <circle cx="106" cy="32" r="4" fill="#FFFFFF" fillOpacity="0.7" />
      </motion.g>
      <circle cx="38" cy="48" r="4" fill="#EC4899" />
      <circle cx="184" cy="52" r="5" fill="#22D3EE" />
    </svg>
  )
}

/**
 * 3D Prism & Spectrum for Visual Learning Studio
 */
export function VisualPrismStudioSvg({ className = 'w-44 h-36' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="vpBeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#EC4899" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path d="M18 92 L95 76" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
      <path d="M122 72 L205 46 L205 112 L122 92 Z" fill="url(#vpBeam)" fillOpacity="0.35" />
      <polygon points="110,28 156,122 64,122" fill="#7C3AED" fillOpacity="0.32" stroke="#22D3EE" strokeWidth="2" />
      <polygon points="110,28 156,122 110,104" fill="#EC4899" fillOpacity="0.35" />
      <circle cx="176" cy="50" r="9" fill="#22D3EE" />
      <circle cx="188" cy="86" r="7" fill="#EC4899" />
      <circle cx="166" cy="112" r="8" fill="#FBBF24" />
    </svg>
  )
}

/**
 * 3D Compass & Target Medal for Practice Center & Examinations
 */
export function CompassTargetSvg({ className = 'w-44 h-36' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 170" fill="none" className={className} aria-hidden="true">
      <circle cx="110" cy="85" r="56" stroke="#7C3AED" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="6 5" />
      <circle cx="110" cy="85" r="40" fill="#22D3EE" fillOpacity="0.14" stroke="#22D3EE" strokeWidth="2" />
      <circle cx="110" cy="85" r="22" fill="#EC4899" fillOpacity="0.2" stroke="#EC4899" strokeWidth="2" />
      <polygon points="110,48 122,85 110,122 98,85" fill="#FBBF24" />
      <circle cx="110" cy="85" r="6" fill="#FFFFFF" />
      <circle cx="52" cy="44" r="6" fill="#22D3EE" />
      <circle cx="172" cy="126" r="7" fill="#EC4899" />
    </svg>
  )
}

/**
 * 3D Neural Prism Core for AI Settings & Content Studio
 */
export function NeuralCoreSvg({ className = 'w-40 h-32' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" fill="none" className={className} aria-hidden="true">
      <circle cx="100" cy="80" r="56" stroke="#7C3AED" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="100" cy="80" r="38" stroke="#22D3EE" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
      <polygon points="100,40 134,80 100,120 66,80" fill="#7C3AED" fillOpacity="0.45" stroke="#22D3EE" strokeWidth="2" />
      <circle cx="100" cy="80" r="12" fill="#EC4899" />
      <circle cx="100" cy="24" r="6" fill="#22D3EE" />
      <circle cx="156" cy="80" r="6" fill="#FBBF24" />
      <circle cx="44" cy="80" r="6" fill="#EC4899" />
      <circle cx="100" cy="136" r="6" fill="#A78BFA" />
    </svg>
  )
}
