export interface ProjectRecord {
  id: string
  title: string
  kind: string
  createdAt: string
  assetCount?: number
  taskCount?: number
}

const PROJECT_STORAGE_KEY = 'video-creative.current-project'
const PROJECT_TITLE_STORAGE_KEY = 'video-creative.current-project-title'
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
export const PROJECT_CHANGE_EVENT = 'video-creative:project-change'

export function readCurrentProjectId() {
  return window.localStorage.getItem(PROJECT_STORAGE_KEY) ?? 'default-project'
}

export function writeCurrentProjectId(projectId: string) {
  window.localStorage.setItem(PROJECT_STORAGE_KEY, projectId)
  window.dispatchEvent(new Event(PROJECT_CHANGE_EVENT))
}

export function readCurrentProjectTitle() {
  return window.localStorage.getItem(PROJECT_TITLE_STORAGE_KEY) ?? 'Project Synthetic Dawn'
}

export function writeCurrentProject(project: Pick<ProjectRecord, 'id' | 'title'>) {
  window.localStorage.setItem(PROJECT_STORAGE_KEY, project.id)
  window.localStorage.setItem(PROJECT_TITLE_STORAGE_KEY, project.title)
  window.dispatchEvent(new Event(PROJECT_CHANGE_EVENT))
}

export async function listProjects(): Promise<ProjectRecord[]> {
  const response = await fetch(`${API_BASE_URL}/api/projects`)
  const result = (await response.json()) as { projects?: ProjectRecord[] }
  return result.projects ?? []
}

export async function readCurrentProject(): Promise<ProjectRecord | null> {
  const projects = await listProjects()
  const currentId = readCurrentProjectId()
  return projects.find((project) => project.id === currentId) ?? projects[0] ?? null
}

export async function createProject(title: string): Promise<ProjectRecord> {
  const response = await fetch(`${API_BASE_URL}/api/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  })
  const result = (await response.json()) as { project?: ProjectRecord }
  if (!result.project) {
    throw new Error('Unable to create project')
  }
  writeCurrentProject(result.project)
  return result.project
}

export async function readProjectStoryboard(projectId = readCurrentProjectId()) {
  const response = await fetch(`${API_BASE_URL}/api/projects/${projectId}/storyboard`)
  const result = (await response.json()) as { storyboard?: { scenes: Array<{ id: string; title: string; text: string }> } | null }
  return result.storyboard
}

export async function writeProjectStoryboard(scenes: Array<{ id: string; title: string; text: string }>, projectId = readCurrentProjectId()) {
  const response = await fetch(`${API_BASE_URL}/api/projects/${projectId}/storyboard`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ scenes }),
  })
  return await response.json()
}
