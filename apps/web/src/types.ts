export type AppRoute = '/' | '/login' | '/dashboard' | '/projects' | '/storyboard' | '/assets' | '/timeline' | '/settings'

export interface NavItem {
  to: AppRoute
  label: string
  description: string
}
