import { useEffect, useState } from 'react'
import { PROJECT_CHANGE_EVENT, listProjects, readCurrentProjectId, writeCurrentProject, type ProjectRecord } from '../project-context'

export function ProjectSwitcher() {
  const [projects, setProjects] = useState<ProjectRecord[]>([])
  const [currentProjectId, setCurrentProjectId] = useState(readCurrentProjectId())

  useEffect(() => {
    const syncProjects = () => {
      listProjects().then((nextProjects) => {
        setProjects(nextProjects)
        setCurrentProjectId(readCurrentProjectId())
      }).catch(() => undefined)
    }

    syncProjects()
    window.addEventListener(PROJECT_CHANGE_EVENT, syncProjects)
    return () => window.removeEventListener(PROJECT_CHANGE_EVENT, syncProjects)
  }, [])

  return (
    <label className="project-switcher">
      <span className="project-switcher-label">当前项目</span>
      <select
        className="project-switcher-select"
        value={currentProjectId}
        onChange={(event) => {
          const project = projects.find((entry) => entry.id === event.target.value)
          if (!project) return
          writeCurrentProject(project)
          setCurrentProjectId(project.id)
        }}
      >
        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.title}
          </option>
        ))}
      </select>
    </label>
  )
}
