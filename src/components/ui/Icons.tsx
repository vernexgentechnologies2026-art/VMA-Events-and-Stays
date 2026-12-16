import {
  Users, Ruler, Car, Utensils, Snowflake, DoorOpen, Sparkles, Waves, Bed, Clock, Home, Leaf, Trees, Sofa, Sun,
  Landmark, Wine, Flower2, Bell, ArrowUpDown, type LucideIcon,
} from 'lucide-react'
import type { SVGProps } from 'react'

const map: Record<string, LucideIcon> = {
  users: Users, ruler: Ruler, car: Car, utensils: Utensils, snowflake: Snowflake, door: DoorOpen,
  sparkles: Sparkles, waves: Waves, bed: Bed, clock: Clock, home: Home, leaf: Leaf, trees: Trees,
  sofa: Sofa, sun: Sun, landmark: Landmark, wine: Wine, flower: Flower2, bell: Bell, lift: ArrowUpDown,
}

export function Icon({ name, ...props }: { name: string; className?: string; strokeWidth?: number; size?: number }) {
  const C = map[name] ?? Sparkles
  return <C aria-hidden="true" strokeWidth={1.25} {...props} />
}

type P = SVGProps<SVGSVGElement>

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)
export const FacebookIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3z" />
  </svg>
)
export const YoutubeIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3L10 15z" />
  </svg>
)
export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M16.02 3C8.84 3 3.02 8.8 3.02 15.96c0 2.29.6 4.52 1.74 6.49L3 29l6.7-1.73a13 13 0 0 0 6.32 1.62h.01c7.17 0 13-5.83 13-12.99C29.03 8.8 23.2 3 16.02 3zm0 23.7h-.01a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.98 1.03 1.06-3.88-.25-.4a10.67 10.67 0 0 1-1.64-5.69c0-5.9 4.8-10.7 10.7-10.7 2.86 0 5.54 1.11 7.56 3.13a10.6 10.6 0 0 1 3.13 7.57c0 5.9-4.8 10.66-10.73 10.66zm5.87-8c-.32-.16-1.9-.94-2.2-1.05-.29-.1-.5-.16-.72.16-.21.32-.83 1.05-1.02 1.26-.19.21-.37.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.54.1-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z" />
  </svg>
)
