import type { NavItem } from '../types'

export const primaryNav: NavItem[] = [
  { to: '/', label: 'Home', description: 'Landing page' },
  { to: '/login', label: 'Access', description: 'Authentication' },
  { to: '/dashboard', label: 'Studio', description: 'AI workspace' },
  { to: '/storyboard', label: 'Storyboard', description: 'Shot planning' },
  { to: '/timeline', label: 'Timeline', description: 'Film assembly' },
  { to: '/assets', label: 'Assets', description: 'Media library' },
  { to: '/settings', label: 'Settings', description: 'Profile and billing' },
]
