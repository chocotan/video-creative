import { readCurrentProjectId } from './project-context'

export interface StudioAsset {
  id: string
  title: string
  type: 'image' | 'video' | 'edit'
  url: string
  meta: string
  createdAt: string
  status?: string
  source?: 'real' | 'placeholder'
  hasAudio?: boolean
  duration?: string
  fileSize?: string
  format?: string
  clipCount?: number
  exportProfile?: string
  clipSummary?: string
  manifestUrl?: string
  renderCommand?: string
  renderScriptUrl?: string
  concatListUrl?: string
  references?: {
    character?: string
    background?: string
    prop?: string
  }
}

export interface ProjectTask {
  id: string
  projectId: string
  taskType: 'image' | 'video' | 'edit'
  status: string
  summary: string
  createdAt: string
}

const STORAGE_KEY_PREFIX = 'video-creative.studio.assets'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
export const STUDIO_ASSET_EVENT = 'video-creative:studio-assets'

export function readStudioAssets(projectId = readCurrentProjectId()): StudioAsset[] {
  const raw = window.localStorage.getItem(`${STORAGE_KEY_PREFIX}.${projectId}`)
  if (!raw) return []

  try {
    const parsed = JSON.parse(raw) as StudioAsset[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeStudioAsset(asset: StudioAsset, projectId = readCurrentProjectId()) {
  const current = readStudioAssets(projectId)
  const next = [asset, ...current].slice(0, 12)
  window.localStorage.setItem(`${STORAGE_KEY_PREFIX}.${projectId}`, JSON.stringify(next))
  window.dispatchEvent(new Event(STUDIO_ASSET_EVENT))
}

export async function syncStudioAssetToProject(asset: StudioAsset, projectId = readCurrentProjectId()) {
  await fetch(`${API_BASE_URL}/api/projects/${projectId}/assets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(asset),
  })
}

export async function readProjectAssets(projectId = readCurrentProjectId()): Promise<StudioAsset[]> {
  const response = await fetch(`${API_BASE_URL}/api/projects/${projectId}/assets`)
  const result = (await response.json()) as { assets?: StudioAsset[] }
  return result.assets ?? []
}

export async function readProjectTasks(projectId = readCurrentProjectId()): Promise<ProjectTask[]> {
  const response = await fetch(`${API_BASE_URL}/api/projects/${projectId}/tasks`)
  const result = (await response.json()) as { tasks?: ProjectTask[] }
  return result.tasks ?? []
}
