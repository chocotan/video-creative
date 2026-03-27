import { createBrowserRouter } from 'react-router-dom'
import { ProtectedRoute } from './protected-route'
import { AssetsPage, DashboardPage, LandingPage, LoginPage, ProjectsPage, SettingsPage, StoryboardPage, TimelinePage } from './pages'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/login', element: <LoginPage /> },
  { path: '/dashboard', element: <ProtectedRoute><DashboardPage /></ProtectedRoute> },
  { path: '/projects', element: <ProtectedRoute><ProjectsPage /></ProtectedRoute> },
  { path: '/storyboard', element: <ProtectedRoute><StoryboardPage /></ProtectedRoute> },
  { path: '/assets', element: <ProtectedRoute><AssetsPage /></ProtectedRoute> },
  { path: '/timeline', element: <ProtectedRoute><TimelinePage /></ProtectedRoute> },
  { path: '/settings', element: <ProtectedRoute><SettingsPage /></ProtectedRoute> },
])
