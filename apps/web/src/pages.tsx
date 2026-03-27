import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './auth'
import { MarketingLayout } from './components/layout'
import { ProjectSwitcher } from './components/project-switcher'
import { PROJECT_CHANGE_EVENT, createProject, listProjects, readCurrentProject, readCurrentProjectId, readCurrentProjectTitle, readProjectStoryboard, writeCurrentProject, writeProjectStoryboard, type ProjectRecord } from './project-context'
import { STUDIO_ASSET_EVENT, readProjectAssets, readProjectTasks, readStudioAssets, writeStudioAsset, type ProjectTask, type StudioAsset } from './studio-assets'

export function LandingPage() {
  return (
    <MarketingLayout>
      <section className="hero-section">
        <div className="hero-aura-1" aria-hidden="true" />
        <div className="hero-aura-2" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge" aria-label="Status: active">
              <span className="hero-badge-dot" aria-hidden="true" />
              Architect Mode Enabled
            </div>
            <h1 className="hero-heading">
              Architects of <br />
              <span className="text-gradient-primary">Intelligence</span>
            </h1>
            <p className="hero-description">
              Step into the observatory where complex data transforms into cinematic vision.
              Create, edit, and animate with the most advanced AI engine ever built.
            </p>
            <div className="hero-ctas">
              <Link className="button button--primary" to="/dashboard">
                Start Creating
              </Link>
              <button className="button button--secondary" type="button">
                View Showcase
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-glow" aria-hidden="true" />
            <div className="hero-image-frame">
              <img
                src="https://picsum.photos/seed/neon-nebula/800/900"
                alt="Neon Nebula — AI-generated abstract landscape"
                width={800}
                height={900}
              />
              <div className="hero-image-overlay">
                <div>
                  <p className="hero-image-overlay-label">Active Generation</p>
                  <p className="hero-image-overlay-title">Neon Nebula 08</p>
                </div>
                <div className="avatar-stack">
                  <div className="avatar" aria-label="User JD">JD</div>
                  <div className="avatar" aria-label="User ML">ML</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-section-inner">
          <div className="section-header">
            <h2 className="section-title">Studio Modules</h2>
            <div className="section-title-underline" />
          </div>

          <div className="bento-grid-new">
            <article className="bento-card bento-card--wide">
              <div>
                <span className="material-symbols-outlined bento-icon" aria-hidden="true">auto_awesome</span>
                <h3 className="bento-card-title">Text-to-Image</h3>
                <p className="bento-card-text">
                  Convert complex linguistic prompts into high-fidelity visual assets with our proprietary Luminal engine.
                  Photorealistic detail with sub-pixel precision.
                </p>
              </div>
              <div className="bento-tags">
                <span className="bento-tag">4K Ultra HD</span>
                <span className="bento-tag">Neural Upscaling</span>
              </div>
            </article>

            <article className="bento-card">
              <div>
                <span className="material-symbols-outlined bento-icon" style={{ color: '#ff51fa' }} aria-hidden="true">brush</span>
                <h3 className="bento-card-title">Precise Editing</h3>
                <p className="bento-card-text">
                  In-paint, out-paint, and manipulate elements within your canvas using semantic masks.
                </p>
              </div>
              <div className="bento-visual">
                <img
                  src="https://picsum.photos/seed/editing-canvas/640/360"
                  alt="Editing canvas preview"
                  loading="lazy"
                />
              </div>
            </article>

            <article className="bento-card">
              <div>
                <span className="material-symbols-outlined bento-icon" style={{ color: '#65afff' }} aria-hidden="true">movie</span>
                <h3 className="bento-card-title">Motion Synthesis</h3>
                <p className="bento-card-text">
                  Animate your creations into cinematic short films. Temporal consistency at its peak.
                </p>
              </div>
              <div className="bento-visual-centered">
                <div className="audio-bars" aria-label="Audio visualization">
                  <div className="audio-bar" aria-hidden="true" />
                  <div className="audio-bar" aria-hidden="true" />
                  <div className="audio-bar" aria-hidden="true" />
                  <div className="audio-bar" aria-hidden="true" />
                </div>
              </div>
            </article>

            <article className="bento-card bento-card--wide" style={{ flexDirection: 'row', alignItems: 'center' }}>
              <div className="collab-flex">
                <div>
                  <span className="material-symbols-outlined bento-icon" aria-hidden="true">group_work</span>
                  <h3 className="bento-card-title">AI Collaboration</h3>
                  <p className="bento-card-text">
                    Invite your team into shared observatory spaces. Work on prompts together in real-time
                    with version control built for latent space.
                  </p>
                </div>
              </div>
              <div className="collab-visual-wrap">
                <div className="collab-visual" aria-label="Collaboration spinner">
                  <div className="collab-ring-1" aria-hidden="true" />
                  <div className="collab-ring-2" aria-hidden="true" />
                  <div className="collab-center" aria-hidden="true">
                    <span className="material-symbols-outlined">hub</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-inner">
          <div className="stats-grid">
            <div>
              <div className="stat-number">2M+</div>
              <div className="stat-label">Assets Generated</div>
            </div>
            <div>
              <div className="stat-number">0.4s</div>
              <div className="stat-label">Latency Speed</div>
            </div>
            <div>
              <div className="stat-number">150+</div>
              <div className="stat-label">Neural Models</div>
            </div>
            <div>
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-card">
            <div className="cta-card-inner">
              <h2 className="cta-heading">
                Ready to build the <span className="text-gradient-primary">future?</span>
              </h2>
              <p className="cta-description">
                Join over 50,000 creators and studios redefining digital artistry.
              </p>
              <Link className="cta-button" to="/dashboard">
                Open Studio Free
              </Link>
              <p className="cta-fine-print">No credit card required for initial observatory phase.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <p className="footer-brand">Neon Observatory</p>
              <p className="footer-brand-desc">
                The premier AI Studio for modern architects. Building the infrastructure
                for the next generation of generative media.
              </p>
            </div>
            <div>
              <p className="footer-col-title">Resources</p>
              <ul className="footer-links">
                <li><a href="#">Documentation</a></li>
                <li><a href="#">API Reference</a></li>
                <li><a href="#">Discord Community</a></li>
                <li><a href="#">Status</a></li>
              </ul>
            </div>
            <div>
              <p className="footer-col-title">Company</p>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copyright">© 2024 Neon Observatory Studio. All rights reserved.</p>
            <div className="footer-social">
              <a href="#" aria-label="Brand awareness">
                <span className="material-symbols-outlined" aria-hidden="true">brand_awareness</span>
              </a>
              <a href="#" aria-label="Public">
                <span className="material-symbols-outlined" aria-hidden="true">public</span>
              </a>
              <a href="#" aria-label="Mail">
                <span className="material-symbols-outlined" aria-hidden="true">mail</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </MarketingLayout>
  )
}

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoading, register, signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')

const nextPath = typeof location.state === 'object' && location.state && 'from' in location.state
    ? String(location.state.from)
    : '/dashboard'

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('邮箱和密码不能为空。')
      return
    }

    try {
      setError('')
      if (authMode === 'register') {
        await register(email.trim(), password.trim())
      } else {
        await signIn(email.trim(), password.trim())
      }
      navigate(nextPath, { replace: true })
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '无法完成认证。')
    }
  }

  return (
    <div className="auth-ambient">
      <div className="auth-grid-bg" aria-hidden="true" />
      <div className="auth-aura-1" aria-hidden="true" />
      <div className="auth-aura-2" aria-hidden="true" />
      <div className="auth-floating-nodes" aria-hidden="true">
        <div className="auth-float-node auth-float-node--primary" style={{ top: '10%', left: '15%', width: '0.5rem', height: '0.5rem' }} />
        <div className="auth-float-node auth-float-node--secondary" style={{ top: '25%', left: '80%', width: '0.375rem', height: '0.375rem', opacity: 0.6 }} />
        <div className="auth-float-node auth-float-node--primary" style={{ top: '70%', left: '10%', width: '0.625rem', height: '0.625rem', opacity: 0.4 }} />
        <div className="auth-float-node auth-float-node--tertiary" style={{ top: '85%', right: '20%', width: '0.375rem', height: '0.375rem', opacity: 0.5 }} />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.1 }}
          aria-hidden="true"
        >
          <path d="M0 0 L 100 100 M 500 200 L 600 400" fill="none" stroke="#8ff5ff" strokeWidth="0.5" />
        </svg>
      </div>

      <main className="auth-main">
        <div className="auth-card-new">
          <div className="auth-brand">
            <h1 className="auth-brand-title">Neon Observatory</h1>
            <p className="auth-brand-sub">进入 AI 工作室的创作控制台</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label className="form-label" htmlFor="email">邮箱</label>
              <div className="input-wrap">
                <span className="material-symbols-outlined input-icon" aria-hidden="true">alternate_email</span>
                <input
                  id="email"
                  className="auth-input"
                  type="email"
                  placeholder="请输入邮箱"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <div className="form-label-row">
                  <label className="form-label" htmlFor="password">密码</label>
                  <a className="form-link" href="#">忘记密码</a>
              </div>
              <div className="input-wrap">
                <span className="material-symbols-outlined input-icon" aria-hidden="true">lock</span>
                <input
                  id="password"
                  className="auth-input"
                  type="password"
                  placeholder="请输入密码"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            </div>

            {error ? <p className="auth-error">{error}</p> : null}

            <button className="auth-submit" type="submit" disabled={isLoading}>
              {isLoading ? '处理中...' : authMode === 'register' ? '注册并进入' : '登录并进入'}
            </button>
          </form>

          <div className="auth-secondary">
            <p className="auth-secondary-text">
              {authMode === 'register' ? '已有账号？' : '还没有账号？'}{' '}
              <button className="auth-secondary-link auth-secondary-link--button" type="button" onClick={() => setAuthMode(authMode === 'register' ? 'login' : 'register')}>
                {authMode === 'register' ? '切换到登录' : '立即注册'}
              </button>
            </p>
          </div>

          <div className="auth-divider" aria-hidden="true">
            <div className="auth-divider-line" />
            <span className="auth-divider-text">或者快速进入</span>
            <div className="auth-divider-line" />
          </div>

          <div className="sso-cluster">
            <button className="sso-btn" type="button" aria-label="Sign in with Google" onClick={async () => { try { await signIn('google@studio.ai', 'demo-password') } catch { await register('google@studio.ai', 'demo-password') } navigate(nextPath, { replace: true }) }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Google 快捷登录
            </button>
            <button className="sso-btn" type="button" aria-label="Sign in with GitHub" onClick={async () => { try { await signIn('github@studio.ai', 'demo-password') } catch { await register('github@studio.ai', 'demo-password') } navigate(nextPath, { replace: true }) }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub 快捷登录
            </button>
          </div>
        </div>
      </main>

      <div className="auth-meta">
        <div className="auth-meta-tags">
          <span className="auth-meta-tag">延迟：24ms</span>
          <span className="auth-meta-tag">节点：在线</span>
        </div>
        <div className="auth-meta-icons">
          <span className="material-symbols-outlined" aria-hidden="true">language</span>
          <span className="material-symbols-outlined" aria-hidden="true">verified_user</span>
        </div>
      </div>

      <div className="auth-accent-bar" aria-hidden="true" />
    </div>
  )
}

export function DashboardPage() {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const [activeMode, setActiveMode] = useState<'image' | 'video' | 'edit'>('image')
  const [prompt, setPrompt] = useState('')
  const [taskStatus, setTaskStatus] = useState('空闲')
  const [taskName, setTaskName] = useState('Variant_Generated_04')
  const [taskMeta, setTaskMeta] = useState('4K Resolution | Cinema Style')
  const [taskPreview, setTaskPreview] = useState('https://picsum.photos/seed/neon-pulse/96/96')
  const [referenceImages, setReferenceImages] = useState<string[]>(['https://picsum.photos/seed/neon-pulse/96/96'])
  const [recentTasks, setRecentTasks] = useState<ProjectTask[]>([])
  const [currentProjectId, setCurrentProjectId] = useState(readCurrentProjectId())
  const [currentProjectTitle, setCurrentProjectTitle] = useState(readCurrentProjectTitle())
  const [projects, setProjects] = useState<ProjectRecord[]>([])
  const [serviceStatus, setServiceStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [serviceName, setServiceName] = useState('video-creative')
  const [storageCount, setStorageCount] = useState(0)
  const [ttsStatus, setTtsStatus] = useState('空闲')
  const [ttsAudioUrl, setTtsAudioUrl] = useState('')
  const currentProject = projects.find((project) => project.id === currentProjectId)

  useEffect(() => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'

    const syncProjectAwareData = () => Promise.all([
      fetch(`${apiBaseUrl}/api/health`).then((response) => response.json() as Promise<{ service?: string }>),
      fetch(`${apiBaseUrl}/api/bootstrap`).then((response) => response.json() as Promise<{ storage?: string[] }>),
      readProjectTasks().catch(() => []),
    ])
      .then(([health, bootstrap, tasks]) => {
        setServiceName(health.service ?? 'video-creative')
        setStorageCount(bootstrap.storage?.length ?? 0)
        setRecentTasks(tasks)
        setServiceStatus('ready')
      })
      .catch(() => {
        setServiceStatus('error')
      })

    const syncProjects = () => listProjects().then((nextProjects) => {
      setProjects(nextProjects)
      const currentId = readCurrentProjectId()
      setCurrentProjectId(currentId)
      const current = nextProjects.find((project) => project.id === currentId) ?? nextProjects[0]
      if (current) setCurrentProjectTitle(current.title)
    }).catch(() => undefined)

    syncProjectAwareData()
    syncProjects()
    window.addEventListener(PROJECT_CHANGE_EVENT, syncProjectAwareData)
    window.addEventListener(PROJECT_CHANGE_EVENT, syncProjects)

    return () => {
      window.removeEventListener(PROJECT_CHANGE_EVENT, syncProjectAwareData)
      window.removeEventListener(PROJECT_CHANGE_EVENT, syncProjects)
    }
  }, [])

  useEffect(() => {
    setReferenceImages((current) => Array.from(new Set([taskPreview, ...current].filter(Boolean))).slice(0, 3))
  }, [taskPreview])

  const handleCreateProject = async () => {
    const project = await createProject(`Project ${Date.now().toString().slice(-4)}`)
    setCurrentProjectId(project.id)
    setCurrentProjectTitle(project.title)
    setRecentTasks([])
    setProjects((current) => [project, ...current])
  }

  const handleSwitchProject = (project: ProjectRecord) => {
    writeCurrentProject(project)
    setCurrentProjectId(project.id)
    setCurrentProjectTitle(project.title)
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
    setTaskStatus('生成中...')

    try {
      const isDefaultPreview = taskPreview === 'https://picsum.photos/seed/neon-pulse/96/96'
      const effectiveReferenceImages = activeMode === 'video' || activeMode === 'edit'
        ? referenceImages.filter((url) => url && url !== 'https://picsum.photos/seed/neon-pulse/96/96')
        : undefined
      const response = await fetch(`${apiBaseUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: currentProjectId,
          mode: activeMode,
          prompt,
          imageUrl: activeMode === 'video' || activeMode === 'edit' ? (isDefaultPreview ? undefined : taskPreview) : undefined,
          referenceImages: effectiveReferenceImages,
        }),
      })
      const result = (await response.json()) as {
        ok?: boolean
        error?: string
        task?: { assetName?: string; summary?: string; assetUrl?: string; status?: string; externalTaskId?: string; id?: string }
      }

      if (!response.ok || !result.ok || !result.task) {
        throw new Error(result.error ?? 'Generation failed')
      }

      setTaskName(result.task.assetName ?? 'Generated asset')
      setTaskMeta(result.task.summary ?? 'Placeholder output ready')
      setTaskPreview(result.task.assetUrl ?? taskPreview)
      setTaskStatus(result.task.status ?? 'completed')
      const nextAsset: StudioAsset = {
        id: crypto.randomUUID(),
        title: result.task.assetName ?? 'Generated asset',
        type: activeMode,
        url: result.task.assetUrl ?? taskPreview,
        meta: result.task.summary ?? 'Placeholder output ready',
        createdAt: new Date().toISOString(),
        status: result.task.status ?? 'completed',
        source: 'real',
        hasAudio: activeMode === 'video',
        references: {
          character: referenceImages[0],
          background: referenceImages[1],
          prop: referenceImages[2],
        },
      }
      const projectId = currentProjectId
      writeStudioAsset(nextAsset, projectId)
      setRecentTasks(await readProjectTasks().catch(() => recentTasks))

      if (activeMode === 'video' && result.task.externalTaskId) {
        for (let attempt = 0; attempt < 3; attempt += 1) {
          await new Promise((resolve) => setTimeout(resolve, 5000))
          const statusResponse = await fetch(`${apiBaseUrl}/api/generate/status/${result.task.externalTaskId}`)
          const statusResult = (await statusResponse.json()) as { task?: { status?: string; assetUrl?: string } }
          setTaskStatus(statusResult.task?.status ?? '处理中')
          setRecentTasks(await readProjectTasks(readCurrentProjectId()).catch(() => recentTasks))
          if (statusResult.task?.assetUrl) {
            setTaskPreview(statusResult.task.assetUrl)
            const videoAsset: StudioAsset = {
              ...nextAsset,
              url: statusResult.task.assetUrl,
              status: statusResult.task.status ?? 'processing',
            }
            const projectId = currentProjectId
            writeStudioAsset(videoAsset, projectId)
          }
          if (statusResult.task?.status === 'completed' && statusResult.task.assetUrl) {
            setTaskMeta('视频任务已完成并生成可用视频')
            break
          }
        }
      }
    } catch (cause) {
      setTaskMeta(cause instanceof Error ? cause.message : 'Generation failed')
      setTaskStatus('error')
    }
  }

  const handleSynthesizeVoice = async () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
    const text = prompt.trim() || 'Hello from Video Creative AI Studio.'
    setTtsStatus('合成中...')

    try {
      const response = await fetch(`${apiBaseUrl}/api/tts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      const result = (await response.json()) as { ok?: boolean; error?: string; audioUrl?: string }
      if (!response.ok || !result.ok || !result.audioUrl) {
        throw new Error(result.error ?? 'TTS generation failed')
      }
      setTtsAudioUrl(result.audioUrl)
      setTtsStatus('已完成')
    } catch (cause) {
      setTtsStatus(cause instanceof Error ? cause.message : '语音生成失败')
    }
  }

  const handleGenerateStoryboardDraft = async () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
    if (!prompt.trim()) return
    setTaskStatus('生成分镜中...')

    try {
      const response = await fetch(`${apiBaseUrl}/api/storyboard/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: prompt.trim(), referenceImages }),
      })
      const result = (await response.json()) as { ok?: boolean; scenes?: Array<{ id: string; title: string; text: string }>; error?: string }
      if (!response.ok || !result.ok || !result.scenes?.length) {
        throw new Error(result.error ?? '分镜草稿生成失败')
      }
      await writeProjectStoryboard(result.scenes)
      setTaskStatus('分镜草稿已生成')
      navigate('/storyboard')
    } catch (cause) {
      setTaskStatus(cause instanceof Error ? cause.message : '分镜草稿生成失败')
    }
  }

  return (
    <div className="dashboard-shell">
      {/* Left Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-sidebar-brand">
          <h1 className="dashboard-brand-title">AI Studio</h1>
          <p className="dashboard-brand-sub">Architect Mode</p>
        </div>
        
        <button className="dashboard-new-project-btn" type="button" onClick={handleCreateProject}>
          <span className="material-symbols-outlined">add</span>
          <span>新建项目</span>
        </button>

        <div className="dashboard-project-list">
          <p className="dashboard-project-list-title">项目</p>
          {projects.slice(0, 5).map((project) => (
            <button
              key={project.id}
              className={`dashboard-project-item${project.id === currentProjectId ? ' dashboard-project-item--active' : ''}`}
              type="button"
              onClick={() => handleSwitchProject(project)}
            >
              <span>{project.title}</span>
              <small>{project.kind} · {project.assetCount ?? 0} 个资产 · {project.taskCount ?? 0} 条任务</small>
            </button>
          ))}
        </div>

        <div className="dashboard-project-list dashboard-project-list--summary">
          <p className="dashboard-project-list-title">项目管理</p>
          <div className="dashboard-project-summary-card">
            <strong>{currentProjectTitle}</strong>
            <small>当前工作区可见 {projects.length} 个项目</small>
          </div>
        </div>
        
        <nav className="dashboard-sidebar-nav">
          <Link className="dashboard-nav-item dashboard-nav-item--active" to="/dashboard">
            <span className="material-symbols-outlined">dashboard</span>
            <span>总览</span>
          </Link>
          <Link to="/projects" className="dashboard-nav-item">
            <span className="material-symbols-outlined">folder_open</span>
            <span>项目</span>
          </Link>
          <Link className="dashboard-nav-item" to="/assets">
            <span className="material-symbols-outlined">perm_media</span>
            <span>资产</span>
          </Link>
          <Link className="dashboard-nav-item" to="/settings">
            <span className="material-symbols-outlined">settings</span>
            <span>设置</span>
          </Link>
        </nav>
        
        <div className="dashboard-sidebar-footer">
          <button type="button" className="dashboard-nav-item">
            <span className="material-symbols-outlined">help</span>
            <span>支持</span>
          </button>
          <button className="dashboard-nav-item" type="button" onClick={signOut}>
            <span className="material-symbols-outlined">logout</span>
            <span>退出</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="dashboard-main">
        {/* Top Header */}
        <header className="dashboard-header">
          <div className="dashboard-header-left">
            <span className="dashboard-project-name">Neon Observatory</span>
            <div className="dashboard-header-divider" />
            <div className="dashboard-project-chip">
              <span>{currentProjectTitle}</span>
            </div>
          </div>
          <div className="dashboard-header-right">
            <button className="dashboard-share-btn" type="button">
              <span className="material-symbols-outlined">share</span>
              <span>分享</span>
            </button>
            <div className="dashboard-header-icons">
              <button className="dashboard-icon-btn" type="button" aria-label="Notifications">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="dashboard-icon-btn" type="button" aria-label="Account">
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
          </div>
        </header>

        {/* Workspace Canvas */}
        <main className="dashboard-workspace">
          {/* Central Preview Canvas */}
          <section className="dashboard-canvas-section">
            <div className="dashboard-canvas-wrapper">
              <img
                className="dashboard-canvas-image"
                src="https://picsum.photos/seed/neural-genesis/1200/800"
                alt="Abstract neural network visual with neon blue and magenta pulses"
              />
              {/* Canvas Overlay Controls */}
              <div className="dashboard-canvas-controls">
                <button className="dashboard-canvas-control-btn" type="button" aria-label="Play">
                  <span className="material-symbols-outlined">play_arrow</span>
                </button>
                <button className="dashboard-canvas-control-btn" type="button" aria-label="Pause">
                  <span className="material-symbols-outlined">pause</span>
                </button>
                <div className="dashboard-progress-bar">
                  <div className="dashboard-progress-fill" style={{ width: '33%' }} />
                </div>
                <button className="dashboard-canvas-control-btn" type="button" aria-label="Fullscreen">
                  <span className="material-symbols-outlined">fullscreen</span>
                </button>
              </div>
              <div className="dashboard-canvas-right-controls">
                <button className="dashboard-canvas-control-btn dashboard-canvas-control-btn--primary" type="button" aria-label="Aspect Ratio">
                  <span className="material-symbols-outlined">aspect_ratio</span>
                </button>
                <button className="dashboard-canvas-control-btn" type="button" aria-label="Layers">
                  <span className="material-symbols-outlined">layers</span>
                </button>
              </div>
            </div>

            {/* Bottom Controls: Voice & Recent Tokens */}
            <div className="dashboard-bottom-cards">
              {/* Voice Synthesis Card */}
              <div className="dashboard-voice-card">
                <div className="dashboard-voice-header">
                  <h3 className="dashboard-voice-title">
                    <span className="material-symbols-outlined dashboard-voice-icon">graphic_eq</span>
                    语音预览
                  </h3>
                  <div className="dashboard-voice-meta">
                    <span>当前音色：ASTRA-01</span>
                    <button className="dashboard-icon-btn" type="button" aria-label="Voice settings">
                      <span className="material-symbols-outlined">settings</span>
                    </button>
                  </div>
                </div>
                <div className="dashboard-voice-content">
                  <div className="dashboard-audio-bars">
                    {[4, 8, 12, 6, 10, 7, 4, 6, 9, 11, 5, 10, 6, 3].map((h, i) => (
                      <div
                        key={i}
                        className="dashboard-audio-bar"
                        style={{ height: `${h * 4}px` }}
                      />
                    ))}
                  </div>
                  <button className="dashboard-listen-btn" type="button" onClick={handleSynthesizeVoice}>
                    <span className="material-symbols-outlined dashboard-listen-icon">mic</span>
                    生成语音预览
                  </button>
                  <p className="dashboard-result-meta">{ttsStatus}</p>
                  {ttsAudioUrl ? (
                    <a className="dashboard-voice-link" href={ttsAudioUrl} target="_blank" rel="noreferrer">
                      打开生成音频
                    </a>
                  ) : null}
                </div>
              </div>

              {/* Recent Tokens Card */}
              <div className="dashboard-tokens-card">
                <h3 className="dashboard-tokens-title">最近素材</h3>
                <div className="dashboard-tokens-grid">
                  <div className="dashboard-token-thumb">
                    <span className="material-symbols-outlined dashboard-token-icon">image</span>
                  </div>
                  <div className="dashboard-token-thumb">
                    <span className="material-symbols-outlined dashboard-token-icon dashboard-token-icon--secondary">movie</span>
                  </div>
                  <div className="dashboard-token-thumb">
                    <span className="material-symbols-outlined dashboard-token-icon dashboard-token-icon--tertiary">music_note</span>
                  </div>
                  <button className="dashboard-token-add" type="button" aria-label="Add token">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* AI Assistant Panel (Right) */}
          <aside className="dashboard-assistant-panel">
            <div className="dashboard-assistant-header">
              <div className="dashboard-assistant-title-row">
                <h2 className="dashboard-assistant-title">神经助手</h2>
                <span className="dashboard-assistant-badge">实时</span>
              </div>
              <p className="dashboard-assistant-desc">可直接发起生图、编辑图或视频任务。</p>
            </div>
            
            <div className="dashboard-assistant-messages">
              {/* AI Message */}
              <div className="dashboard-ai-message">
                <div className="dashboard-message-bubble">
                  <p>I've analyzed your current scene. Should I apply the <span className="dashboard-highlight">Neon Pulse</span> style to the background layers, or would you like to generate a new foreground subject?</p>
                </div>
                <span className="dashboard-message-time">2:41 PM</span>
              </div>

              {/* Suggestion Chips */}
              <div className="dashboard-suggestion-chips">
                <button className="dashboard-chip" type="button">Apply Neon Pulse</button>
                <button className="dashboard-chip" type="button">Add Cyber-city skyline</button>
                <button className="dashboard-chip" type="button">Increase lighting contrast</button>
              </div>

              {/* Action Result */}
              <div className="dashboard-result-card">
                <div className="dashboard-result-thumb">
                  <img
                    src={taskPreview}
                    alt="Generated variant preview"
                  />
                </div>
                <div className="dashboard-result-info">
                  <p className="dashboard-result-name">{taskName}</p>
                  <p className="dashboard-result-meta">{taskMeta}</p>
                </div>
                <button className="dashboard-icon-btn dashboard-icon-btn--muted" type="button" aria-label="Download">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>

              <div className="dashboard-service-card">
                <div>
                  <p className="dashboard-service-label">Backend link</p>
                  <p className="dashboard-service-name">{serviceName}</p>
                </div>
                <div className="dashboard-service-meta">
                  <span className={`dashboard-service-pill dashboard-service-pill--${serviceStatus}`}>
                    {serviceStatus}
                  </span>
                  <span>{storageCount} storage bindings</span>
                </div>
              </div>

              <div className="dashboard-service-card">
                <div>
                  <p className="dashboard-service-label">生成任务</p>
                  <p className="dashboard-service-name">{taskStatus}</p>
                </div>
                <div className="dashboard-service-meta">
                  <span className={`dashboard-service-pill dashboard-service-pill--${taskStatus === 'error' ? 'error' : taskStatus === 'Generating...' ? 'loading' : 'ready'}`}>
                    {activeMode}
                  </span>
                  <span>{prompt.trim() ? 'Prompt queued from studio input' : 'Waiting for prompt'}</span>
                </div>
              </div>

              <div className="dashboard-service-card">
                <div>
                  <p className="dashboard-service-label">最近任务</p>
                  <p className="dashboard-service-name">{recentTasks[0]?.taskType?.toUpperCase() ?? 'No tasks yet'}</p>
                </div>
                <div className="dashboard-service-meta">
                  <span className="dashboard-service-pill dashboard-service-pill--ready">{recentTasks.length}</span>
                  <span>{recentTasks[0]?.summary ?? 'Waiting for first generation record'}</span>
                </div>
              </div>

              <div className="dashboard-service-card">
                <div>
                  <p className="dashboard-service-label">项目概览</p>
                  <p className="dashboard-service-name">{currentProjectTitle}</p>
                </div>
                <div className="dashboard-service-meta">
                  <span className="dashboard-service-pill dashboard-service-pill--ready">{currentProject?.assetCount ?? 0}A</span>
                  <span>{currentProject?.taskCount ?? 0} tasks tracked in current project</span>
                </div>
              </div>

              {recentTasks.length === 0 ? (
                <div className="dashboard-empty-state">
                  <p className="dashboard-service-label">Current project</p>
                  <strong>{currentProjectTitle}</strong>
                  <p className="dashboard-result-meta">This project has no task history yet. Generate an image, video, or edit to start the timeline.</p>
                </div>
              ) : null}
            </div>

            {/* AI Input Cluster */}
            <div className="dashboard-input-cluster">
              <div className="dashboard-input-modes">
                <button className={`dashboard-mode-btn${activeMode === 'image' ? ' dashboard-mode-btn--active' : ''}`} type="button" onClick={() => setActiveMode('image')}>
                  <span className="material-symbols-outlined">image</span>
                  <span>生图</span>
                </button>
                <button className={`dashboard-mode-btn${activeMode === 'video' ? ' dashboard-mode-btn--active' : ''}`} type="button" onClick={() => setActiveMode('video')}>
                  <span className="material-symbols-outlined">videocam</span>
                  <span>视频</span>
                </button>
                <button className={`dashboard-mode-btn${activeMode === 'edit' ? ' dashboard-mode-btn--active' : ''}`} type="button" onClick={() => setActiveMode('edit')}>
                  <span className="material-symbols-outlined">brush</span>
                  <span>编辑</span>
                </button>
              </div>
              <div className="dashboard-input-wrapper">
                <textarea
                  className="dashboard-input"
                  placeholder="输入创意，一键生成分镜或直接生成图像/视频。"
                  rows={4}
                  value={prompt}
                  onChange={(event) => setPrompt(event.target.value)}
                />
                <button className="dashboard-send-btn" type="button" aria-label="Send" onClick={handleGenerate}>
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
              <button className="dashboard-chip" type="button" onClick={handleGenerateStoryboardDraft}>一键生成分镜</button>
            </div>
          </aside>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="dashboard-mobile-nav">
        <button className="dashboard-mobile-nav-item dashboard-mobile-nav-item--active" type="button">
          <span className="material-symbols-outlined dashboard-mobile-icon">dashboard</span>
            <span>首页</span>
        </button>
        <button className="dashboard-mobile-nav-item" type="button">
          <span className="material-symbols-outlined dashboard-mobile-icon">folder_open</span>
          <span>Projects</span>
        </button>
        <button className="dashboard-mobile-nav-item" type="button">
          <span className="material-symbols-outlined dashboard-mobile-icon">perm_media</span>
          <span>Assets</span>
        </button>
        <button className="dashboard-mobile-nav-item" type="button">
          <span className="material-symbols-outlined dashboard-mobile-icon">settings</span>
          <span>Settings</span>
        </button>
      </nav>
    </div>
  )
}

export function StoryboardPage() {
  const [storyboardProjectTitle, setStoryboardProjectTitle] = useState(readCurrentProjectTitle())
  const [storyboardProjectStats, setStoryboardProjectStats] = useState<{ assetCount: number; taskCount: number }>({ assetCount: 0, taskCount: 0 })
  const [storyboardTasks, setStoryboardTasks] = useState<ProjectTask[]>([])
  const [storyboardSaveStatus, setStoryboardSaveStatus] = useState('空闲')
  const [storyboardGenerateStatus, setStoryboardGenerateStatus] = useState('空闲')
  const [scriptScenes, setScriptScenes] = useState([
    { id: 'scene-01', title: 'SCENE 01: EXTERIOR - NEON TOWER - NIGHT', text: 'A wide shot of the obsidian skyscraper. Rain falls in glowing cyan streaks. A solitary figure stands on the ledge, looking at the nebula above.' },
    { id: 'scene-02', title: 'SCENE 02: INTERIOR - THE CORE - MOMENTS LATER', text: 'Pulse of the reactor humming. The figure steps inside, light reflecting off their chrome arm. Everything is saturated in deep magenta.' },
    { id: 'scene-03', title: 'SCENE 03: CLOSE UP - REACTOR INTERFACE', text: 'Hand touches the glass. Symbols begin to swirl. The AI starts the synchronization sequence.' },
    { id: 'scene-04', title: 'SCENE 04: EXTERIOR - CITYSCAPE - CONTINUOUS', text: 'Energy ripples from the tower across the city. The darkness is pushed back by the first wave of the synthetic dawn.' },
  ])
  const [shots, setShots] = useState([
    {
      id: 'scene-01',
      scene: 'SCENE 01',
      title: 'Neon Tower Vista',
      image: 'https://picsum.photos/seed/neon-tower/800/450',
      prompt: '',
      status: 'Generate Video',
      progressLabel: 'Ready to render',
      progress: 0,
      source: 'Local Placeholder',
      references: {
        character: 'https://picsum.photos/seed/scene01-character/320/320',
        background: 'https://picsum.photos/seed/scene01-background/320/320',
        prop: 'https://picsum.photos/seed/scene01-prop/320/320',
      },
    },
    {
      id: 'scene-02',
      scene: 'SCENE 02',
      title: 'The Reactor Core',
      image: 'https://picsum.photos/seed/reactor-core/800/450',
      prompt: '',
      status: 'Generate Video',
      progressLabel: 'Ready to render',
      progress: 0,
      source: 'Local Placeholder',
      references: {
        character: 'https://picsum.photos/seed/scene02-character/320/320',
        background: 'https://picsum.photos/seed/scene02-background/320/320',
        prop: 'https://picsum.photos/seed/scene02-prop/320/320',
      },
    },
    {
      id: 'scene-03',
      scene: 'SCENE 03',
      title: 'Control Interface',
      image: '',
      prompt: '',
      status: 'Queued',
      progressLabel: 'Awaiting visuals',
      progress: 0,
      source: 'Pending Source',
      references: {
        character: 'https://picsum.photos/seed/scene03-character/320/320',
        background: 'https://picsum.photos/seed/scene03-background/320/320',
        prop: 'https://picsum.photos/seed/scene03-prop/320/320',
      },
    },
    {
      id: 'scene-04',
      scene: 'SCENE 04',
      title: 'City Awakening',
      image: '',
      prompt: '',
      status: 'Pending',
      progressLabel: 'Awaiting visuals',
      progress: 0,
      source: 'Pending Source',
      references: {
        character: 'https://picsum.photos/seed/scene04-character/320/320',
        background: 'https://picsum.photos/seed/scene04-background/320/320',
        prop: 'https://picsum.photos/seed/scene04-prop/320/320',
      },
    },
  ])
  const [storyboardStatus, setStoryboardStatus] = useState('空闲')

  useEffect(() => {
    const syncTasks = () => {
      readProjectTasks().then(setStoryboardTasks).catch(() => undefined)
      readProjectStoryboard().then((storyboard) => {
        if (storyboard?.scenes?.length) setScriptScenes(storyboard.scenes)
      }).catch(() => undefined)
      readCurrentProject().then((project) => {
        if (project) {
          setStoryboardProjectTitle(project.title)
          setStoryboardProjectStats({ assetCount: project.assetCount ?? 0, taskCount: project.taskCount ?? 0 })
        }
      }).catch(() => undefined)
    }
    syncTasks()
    window.addEventListener(PROJECT_CHANGE_EVENT, syncTasks)
    return () => window.removeEventListener(PROJECT_CHANGE_EVENT, syncTasks)
  }, [])

  useEffect(() => {
    setShots((current) => current.map((shot, index) => {
      const mappedScene = scriptScenes[index]
      if (!mappedScene) return shot
      return {
        ...shot,
        scene: mappedScene.title.split(':')[0] || shot.scene,
        title: mappedScene.title.replace(/^SCENE\s+\d+\s*:\s*/i, '') || shot.title,
        progressLabel: mappedScene.text || shot.progressLabel,
      }
    }))
  }, [scriptScenes])

  const handleSaveStoryboard = async () => {
    setStoryboardSaveStatus('保存中...')
    try {
      await writeProjectStoryboard(scriptScenes)
      setStoryboardSaveStatus('已保存')
    } catch {
      setStoryboardSaveStatus('保存失败')
    }
  }

  const handleGenerateStoryboard = async () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
    const idea = scriptScenes.map((scene) => scene.text).join(' ')
    setStoryboardGenerateStatus('生成中...')
    try {
      const response = await fetch(`${apiBaseUrl}/api/storyboard/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      })
      const result = (await response.json()) as { ok?: boolean; scenes?: Array<{ id: string; title: string; text: string }>; error?: string }
      if (!response.ok || !result.ok || !result.scenes?.length) {
        throw new Error(result.error ?? 'Storyboard generation failed')
      }
      setScriptScenes(result.scenes)
      setStoryboardGenerateStatus('已生成')
    } catch (cause) {
      setStoryboardGenerateStatus(cause instanceof Error ? cause.message : '分镜生成失败')
    }
  }

  const triggerShotGeneration = async (shotId: string) => {
    const targetShot = shots.find((shot) => shot.id === shotId)
    if (!targetShot) return

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'

    setShots((current) => current.map((shot) =>
      shot.id === shotId ? { ...shot, status: '生成中...', progressLabel: '视频生成', progress: 45, source: '真实视频任务 · 内建音频' } : shot,
    ))

    try {
      const response = await fetch(`${apiBaseUrl}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'video',
          prompt: `${targetShot.title} ${targetShot.prompt}`.trim(),
          imageUrl: targetShot.image || 'https://picsum.photos/seed/storyboard-source/1024/1024',
          referenceImages: [targetShot.references.character, targetShot.references.background, targetShot.references.prop],
        }),
      })
      const result = (await response.json()) as {
        ok?: boolean
        error?: string
        task?: { assetUrl?: string; assetName?: string; status?: string; externalTaskId?: string }
      }

      if (!response.ok || !result.ok || !result.task) {
        throw new Error(result.error ?? 'Scene generation failed')
      }

      setShots((current) => current.map((shot) =>
        shot.id === shotId
          ? {
              ...shot,
              image: result.task?.assetUrl ?? shot.image,
              status: result.task?.status === 'completed' ? 'Completed' : result.task?.status ?? 'Queued',
              progressLabel: result.task?.assetName ?? 'Real task created',
              progress: result.task?.status === 'completed' ? 100 : 55,
              source: result.task?.externalTaskId ? '真实视频任务 · 内建音频' : '真实接口结果',
            }
          : shot,
      ))
      const nextAsset: StudioAsset = {
        id: crypto.randomUUID(),
        title: result.task?.assetName ?? targetShot.title,
        type: 'video',
        url: result.task?.assetUrl ?? targetShot.image,
        meta: `${targetShot.scene} • ${targetShot.title}`,
        createdAt: new Date().toISOString(),
        status: result.task?.status ?? 'queued',
        source: 'real',
        hasAudio: true,
        references: targetShot.references,
      }
      writeStudioAsset(nextAsset)
    } catch (cause) {
      setShots((current) => current.map((shot) =>
        shot.id === shotId
          ? {
              ...shot,
              status: 'Error',
              progressLabel: cause instanceof Error ? cause.message : 'Scene generation failed',
              progress: 0,
            }
          : shot,
      ))
    }
  }

  const synthesizeAllScenes = async () => {
    setStoryboardStatus('全部场景生成中...')

    for (const shot of shots) {
      // sequential on purpose to keep placeholder statuses legible
      // eslint-disable-next-line no-await-in-loop
      await triggerShotGeneration(shot.id)
    }

    setStoryboardStatus('全部场景已更新')
  }

  return (
    <div className="storyboard-shell">
      <header className="storyboard-topnav">
        <h1 className="storyboard-topnav-brand">Neon Observatory</h1>
        <nav className="storyboard-topnav-nav">
          <Link to="/storyboard" className="nav-active">分镜</Link>
          <Link to="/timeline">时间线</Link>
          <Link to="/assets">资产</Link>
          <button type="button">导出</button>
        </nav>
        <div className="storyboard-topnav-actions">
          <ProjectSwitcher />
          <button className="storyboard-generate-btn" type="button">
            <span className="material-symbols-outlined">auto_videocam</span>
            Generate Film
          </button>
          <div className="storyboard-topnav-icons">
            <button className="icon-btn" type="button" aria-label="Settings">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <button className="icon-btn" type="button" aria-label="Account">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <aside className="storyboard-sidebar">
        <div className="storyboard-studio-card">
          <div className="storyboard-studio-avatar">
            <span className="material-symbols-outlined">movie_filter</span>
          </div>
          <div className="storyboard-studio-info">
            <p className="storyboard-studio-name">Studio Alpha</p>
            <p className="storyboard-studio-label">AI 分镜助手</p>
          </div>
        </div>
        <button className="storyboard-new-scene-btn" type="button">
          <span className="material-symbols-outlined">add</span>
            新建场景
        </button>
        <nav className="storyboard-sidebar-nav">
          <button type="button" className="storyboard-nav-item">
            <span className="material-symbols-outlined">edit_note</span>
            草稿
          </button>
          <Link to="/storyboard" className="storyboard-nav-item active">
            <span className="material-symbols-outlined">movie_filter</span>
            场景
          </Link>
          <button type="button" className="storyboard-nav-item">
            <span className="material-symbols-outlined">graphic_eq</span>
            音频
          </button>
          <button type="button" className="storyboard-nav-item">
            <span className="material-symbols-outlined">auto_awesome</span>
            FX
          </button>
          <Link to="/assets" className="storyboard-nav-item">
            <span className="material-symbols-outlined">folder_open</span>
            资产库
          </Link>
        </nav>
        <div className="storyboard-sidebar-footer">
          <button type="button" className="storyboard-footer-link">
            <span className="material-symbols-outlined">help_outline</span>
            帮助
          </button>
          <div className="storyboard-footer-link">
            <span className="material-symbols-outlined" style={{ color: '#22c55e' }}>sensors</span>
              <span>状态</span>
          </div>
        </div>
      </aside>

      <main className="storyboard-center">
        <section className="storyboard-script-panel">
          <div className="storyboard-script-header">
            <h2 className="storyboard-script-title">
              <span className="material-symbols-outlined">description</span>
              分镜脚本
            </h2>
            <span className="storyboard-script-version">V 0.4.2 Beta</span>
          </div>
          <div className="storyboard-script-content">
            <button className="storyboard-magic-btn" type="button" aria-label="AI assist" onClick={handleGenerateStoryboard}>
              <span className="material-symbols-outlined">magic_button</span>
            </button>
            {scriptScenes.map((scene, index) => (
              <div className={`scene-node${index === 0 ? '' : ' scene-node-dim'}`} key={scene.id}>
                <p className="scene-node-title">{scene.title}</p>
                <textarea
                  className="scene-node-textarea"
                  value={scene.text}
                  onChange={(event) => {
                    const nextText = event.target.value
                    setScriptScenes((current) => current.map((entry) => entry.id === scene.id ? { ...entry, text: nextText } : entry))
                  }}
                />
              </div>
            ))}
            <div className="storyboard-add-scene-hint">
              <span>继续输入以添加场景... · {storyboardSaveStatus} · {storyboardGenerateStatus}</span>
            </div>
          </div>
        </section>

        <section className="storyboard-canvas">
          <div className="storyboard-canvas-header">
            <div className="storyboard-canvas-header-left">
              <h1>分镜编排台</h1>
              <p>正在为「{storyboardProjectTitle}」编排视觉场景</p>
            </div>
            <div className="storyboard-canvas-actions">
              <div className="storyboard-summary-pill">{storyboardProjectStats.assetCount} assets · {storyboardProjectStats.taskCount} tasks</div>
              <Link className="storyboard-action-btn storyboard-action-btn-secondary" to="/timeline">
                <span className="material-symbols-outlined">sync_alt</span>
                送入时间线
              </Link>
              <button className="storyboard-action-btn storyboard-action-btn-primary" type="button" onClick={synthesizeAllScenes}>
                <span className="material-symbols-outlined">auto_videocam</span>
                生成全部场景
              </button>
              <button className="storyboard-action-btn storyboard-action-btn-secondary" type="button" onClick={handleSaveStoryboard}>
                <span className="material-symbols-outlined">save</span>
                保存脚本
              </button>
            </div>
          </div>

          <div className="storyboard-bento">
            {shots.map((shot) => {
              const isPending = !shot.image && shot.status === 'Pending'
              const isQueued = !shot.image && shot.status === 'Queued'

              return (
                <article className="storyboard-card" key={shot.id}>
                  <div className="storyboard-card-visual">
                    {shot.image ? (
                      <img src={shot.image} alt={shot.title} />
                    ) : isQueued ? (
                      <div className="storyboard-card-generating">
                        <span className="material-symbols-outlined">image</span>
                  <p>正在生成视觉草图...</p>
                      </div>
                    ) : (
                      <div className="storyboard-card-pending">
                        <span className="material-symbols-outlined">add_photo_alternate</span>
                        <p>Click to Generate Visuals</p>
                      </div>
                    )}
                    <span className={`storyboard-card-scene-badge${shot.image ? '' : ' dim'}`}>{shot.scene}</span>
                    <div className="storyboard-card-actions">
                      <button className="storyboard-card-action-btn" type="button" aria-label="Refresh" onClick={() => triggerShotGeneration(shot.id)}>
                        <span className="material-symbols-outlined">refresh</span>
                      </button>
                      <button className="storyboard-card-action-btn" type="button" aria-label="Upload">
                        <span className="material-symbols-outlined">upload_file</span>
                      </button>
                    </div>
                  </div>
                  <div className="storyboard-card-content" style={shot.image || shot.status === 'Completed' ? undefined : { opacity: 0.7 }}>
                    <div className="storyboard-card-header">
                      <h3 className="storyboard-card-title">{shot.title}</h3>
                      <button className="storyboard-card-status" type="button" onClick={() => triggerShotGeneration(shot.id)} disabled={shot.status === 'Generating...'}>
                        {shot.status}
                      </button>
                    </div>
                    <p className="storyboard-card-meta">{shot.source} · {shot.progressLabel}</p>
                    <div className="storyboard-card-input">
                      <input
                        type="text"
                        placeholder={isPending ? 'Visual generation in progress...' : 'Refine scene motion...'}
                        value={shot.prompt}
                        onChange={(event) => {
                          const nextPrompt = event.target.value
                          setShots((current) => current.map((entry) => entry.id === shot.id ? { ...entry, prompt: nextPrompt } : entry))
                        }}
                        disabled={shot.status === 'Generating...'}
                      />
                      <button className="storyboard-card-send" type="button" aria-label="Send" onClick={() => triggerShotGeneration(shot.id)}>
                        <span className="material-symbols-outlined">send</span>
                      </button>
                    </div>
                    <div className="storyboard-reference-grid">
                      <div className="storyboard-reference-chip">
                        <span className="storyboard-reference-label">Character</span>
                        <span>Attached</span>
                      </div>
                      <div className="storyboard-reference-chip">
                        <span className="storyboard-reference-label">Background</span>
                        <span>Attached</span>
                      </div>
                      <div className="storyboard-reference-chip">
                        <span className="storyboard-reference-label">Prop</span>
                        <span>Attached</span>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <aside className="storyboard-synthesis">
          <h2 className="storyboard-synthesis-title">
            <span className="material-symbols-outlined">query_stats</span>
            合成进度
          </h2>
          <div className="storyboard-synthesis-list">
            {shots.map((shot) => (
              <div className={`storyboard-progress-item${shot.progress === 0 ? ' dim' : ''}`} key={`${shot.id}-progress`}>
                <div className="storyboard-progress-header">
                  <span className="storyboard-progress-label">{shot.scene}</span>
                  <span className={`storyboard-progress-status${shot.progress === 0 ? ' empty' : ''}`}>{shot.status}</span>
                </div>
                <div className="storyboard-progress-bar">
                  <div className={`storyboard-progress-fill${shot.progress === 0 ? ' empty' : ''}`} style={{ width: `${shot.progress}%` }} />
                </div>
                <div className="storyboard-progress-meta">
                  <span>{shot.progressLabel}</span>
                  <span>{shot.progress}%</span>
                </div>
                <div className="storyboard-progress-meta">
                  <span>{shot.source}</span>
                  <span>{shot.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="storyboard-gpu-status">
            <div className="storyboard-gpu-card">
              <div className="storyboard-gpu-icon">
                <span className="material-symbols-outlined">memory</span>
              </div>
              <div className="storyboard-gpu-info">
                <p className="storyboard-gpu-label">GPU Load</p>
                <p className="storyboard-gpu-node">{storyboardTasks[0]?.summary ?? storyboardStatus}</p>
              </div>
            </div>
          </div>
        </aside>
      </main>

      <Link className="storyboard-fab" to="/timeline">
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
        Preview Master Film
      </Link>
    </div>
  )
}

export function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectRecord[]>([])
  const [currentProjectId, setCurrentProjectId] = useState(readCurrentProjectId())
  const navigate = useNavigate()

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

  const handleCreateProject = async () => {
    const project = await createProject(`Project ${Date.now().toString().slice(-4)}`)
    setProjects((current) => [project, ...current])
    setCurrentProjectId(project.id)
  }

  return (
    <div className="projects-shell">
      <header className="projects-header">
        <div>
          <p className="eyebrow">Workspace</p>
          <h1 className="projects-title">项目管理</h1>
        </div>
        <div className="projects-header-actions">
          <ProjectSwitcher />
          <button className="button button--primary" type="button" onClick={handleCreateProject}>新建项目</button>
        </div>
      </header>

      <section className="projects-grid">
        {projects.map((project) => (
          <button
            className={`projects-card${project.id === currentProjectId ? ' projects-card--active' : ''}`}
            key={project.id}
            type="button"
            onClick={() => {
              writeCurrentProject(project)
              setCurrentProjectId(project.id)
              navigate('/dashboard')
            }}
          >
            <p className="eyebrow">{project.kind}</p>
            <h2>{project.title}</h2>
            <div className="projects-card-meta">
              <span>{project.assetCount ?? 0} 个资产</span>
              <span>{project.taskCount ?? 0} 条任务</span>
            </div>
            {project.id === currentProjectId ? <span className="projects-card-active-badge">当前激活</span> : null}
            <span className="projects-card-enter">进入工作台</span>
          </button>
        ))}
      </section>
    </div>
  )
}

export function AssetsPage() {
  const [assetsProjectTitle, setAssetsProjectTitle] = useState(readCurrentProjectTitle())
  const [assetsProjectStats, setAssetsProjectStats] = useState<{ assetCount: number; taskCount: number }>({ assetCount: 0, taskCount: 0 })
  const [studioAssets, setStudioAssets] = useState<StudioAsset[]>([])
  const [projectTasks, setProjectTasks] = useState<ProjectTask[]>([])
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
      const syncAssets = () => {
      const projectId = readCurrentProjectId()
      setStudioAssets(readStudioAssets(projectId))
      readProjectAssets(projectId).then((assets) => {
        if (assets.length > 0) setStudioAssets(assets)
      }).catch(() => undefined)
      readProjectTasks(projectId).then(setProjectTasks).catch(() => undefined)
      readCurrentProject().then((project) => {
        if (project) {
          setAssetsProjectTitle(project.title)
          setAssetsProjectStats({ assetCount: project.assetCount ?? 0, taskCount: project.taskCount ?? 0 })
        }
      }).catch(() => undefined)
    }

    syncAssets()
    window.addEventListener('focus', syncAssets)
    window.addEventListener('storage', syncAssets)
    window.addEventListener(PROJECT_CHANGE_EVENT, syncAssets)
    window.addEventListener(STUDIO_ASSET_EVENT, syncAssets)

    return () => {
      window.removeEventListener('focus', syncAssets)
      window.removeEventListener('storage', syncAssets)
      window.removeEventListener(PROJECT_CHANGE_EVENT, syncAssets)
      window.removeEventListener(STUDIO_ASSET_EVENT, syncAssets)
    }
  }, [])

  return (
    <div className="assets-shell">
      {/* Fixed Left Asset-Library Shell Sidebar */}
      <aside className="assets-sidebar">
        <div className="assets-sidebar-brand">
          <h1 className="assets-brand-title">Neon Observatory</h1>
          <p className="assets-brand-sub">AI Asset Studio</p>
        </div>

        <button className="assets-new-project-btn" type="button">
          <span className="material-symbols-outlined">add</span>
          <span>New Project</span>
        </button>

        <nav className="assets-sidebar-nav">
          <div className="assets-nav-section-label">媒体库</div>
          <Link className="assets-nav-item assets-nav-item--active" to="/assets">
            <span className="material-symbols-outlined">image</span>
            <span>图片</span>
          </Link>
          <button type="button" className="assets-nav-item">
            <span className="material-symbols-outlined">movie</span>
            <span>视频</span>
          </button>
          <button type="button" className="assets-nav-item">
            <span className="material-symbols-outlined">audiotrack</span>
            <span>音频</span>
          </button>
          <button type="button" className="assets-nav-item">
            <span className="material-symbols-outlined">model_training</span>
            <span>模型</span>
          </button>

          <div className="assets-nav-section-label">智能文件夹</div>
          <button type="button" className="assets-nav-item assets-nav-item--folder">
            <span className="material-symbols-outlined">folder</span>
            <span>Synthetic Dawn</span>
          </button>
          <button type="button" className="assets-nav-item assets-nav-item--folder">
            <span className="material-symbols-outlined">folder</span>
            <span>Neural Archive</span>
          </button>
        </nav>

        <div className="assets-sidebar-footer">
          <Link className="assets-nav-item" to="/settings">
            <span className="material-symbols-outlined">settings</span>
            <span>设置</span>
          </Link>
          <button type="button" className="assets-nav-item">
            <span className="material-symbols-outlined">help</span>
            <span>支持</span>
          </button>
          <div className="assets-user-profile">
            <div className="assets-user-avatar">
              <img
                src="https://picsum.photos/seed/user-avatar/64/64"
                alt="User profile"
              />
            </div>
            <div className="assets-user-info">
              <span className="assets-user-name">Aether_Nexus</span>
              <span className="assets-user-plan">Pro Plan</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Fixed Top Bar */}
      <header className="assets-topbar">
        <div className="assets-topbar-left">
          <div className="assets-search-wrapper">
            <span className="material-symbols-outlined assets-search-icon">search</span>
            <input
              className="assets-search-input"
              type="text"
              placeholder="Search assets, models, or tags..."
            />
          </div>
          <div className="assets-view-toggle">
            <button className="assets-view-btn assets-view-btn--active" type="button" aria-label="Grid view">
              <span className="material-symbols-outlined">grid_view</span>
            </button>
            <button className="assets-view-btn" type="button" aria-label="List view">
              <span className="material-symbols-outlined">format_list_bulleted</span>
            </button>
          </div>
        </div>

        <div className="assets-topbar-right">
          <ProjectSwitcher />
          <button className="assets-generate-btn" type="button">Generate</button>
          <button className="assets-upload-btn" type="button">Upload</button>
          <div className="assets-topbar-divider" />
          <button className="assets-icon-btn" type="button" aria-label="Notifications">
            <span className="material-symbols-outlined">notifications</span>
            <span className="assets-notification-dot" />
          </button>
          <button className="assets-icon-btn" type="button" aria-label="Menu">
            <span className="material-symbols-outlined">apps</span>
          </button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="assets-main">
        {/* Media Library Header */}
        <div className="assets-library-header">
          <h1 className="assets-library-title">媒体库 · {assetsProjectTitle}</h1>
          <div className="assets-library-stats">
            <span className="assets-stat">
              <span className="assets-stat-dot assets-stat-dot--primary" />
              {assetsProjectStats.assetCount || 0} 项目资产
            </span>
            <span className="assets-stat">
              <span className="assets-stat-dot assets-stat-dot--secondary" />
              1 个活跃项目
            </span>
            <span className="assets-stat">
              <span className="assets-stat-dot assets-stat-dot--tertiary" />
              {assetsProjectStats.taskCount || 0} 条任务记录
            </span>
          </div>
        </div>

        {/* Bento-Style Asset Grid */}
        <div className="assets-bento-grid">
          {studioAssets.length === 0 ? (
            <article className="asset-card asset-card--empty">
              <div className="asset-card-info">
                <h3 className="asset-card-title">当前项目还没有生成资产</h3>
                <div className="asset-card-meta">
                    <span>请切换项目，或先在工作台生成新的结果。</span>
                </div>
              </div>
            </article>
          ) : null}

          {studioAssets.map((asset) => (
            <article className="asset-card" key={asset.id}>
              <div className="asset-card-visual">
                <img src={asset.url} alt={asset.title} />
                <span className="asset-card-badge">{asset.title.startsWith('final_film_') ? '最终成片' : '工作室输出'}</span>
              </div>
              <div className="asset-card-info">
                <h3 className="asset-card-title">{asset.title}</h3>
                <div className="asset-card-meta">
                  <span>{asset.type.toUpperCase()} • {asset.source === 'real' ? '真实接口' : '本地结果'}</span>
                  <span className="asset-card-size">{asset.meta}</span>
                </div>
                {asset.status ? <div className="asset-card-meta"><span>状态：{asset.status}</span></div> : null}
                {asset.type === 'video' && (asset.hasAudio || asset.source === 'real') ? <div className="asset-card-meta"><span>内建音频</span></div> : null}
                {asset.title.startsWith('final_film_') ? <div className="asset-card-meta"><span>类型：最终成片结果</span></div> : null}
                {asset.title.startsWith('final_film_') ? <div className="asset-card-meta"><span>{asset.format ?? 'MOV'} · {asset.duration ?? '05:12'} · {asset.fileSize ?? '未知大小'} · {asset.clipCount ?? 0} 个片段</span></div> : null}
                {asset.title.startsWith('final_film_') && asset.exportProfile ? <div className="asset-card-meta"><span>来源说明：{asset.exportProfile}</span></div> : null}
                {asset.title.startsWith('final_film_') && asset.clipSummary ? <div className="asset-card-meta"><span>片段摘要：{asset.clipSummary}</span></div> : null}
                {asset.title.startsWith('final_film_') ? <a className="asset-card-open-link" href={asset.url} target="_blank" rel="noreferrer">打开成片文件</a> : null}
                {asset.title.startsWith('final_film_') && asset.manifestUrl ? <a className="asset-card-open-link" href={asset.manifestUrl} download={`${asset.title}.json`}>下载导出清单</a> : null}
                {asset.title.startsWith('final_film_') && asset.concatListUrl ? <a className="asset-card-open-link" href={asset.concatListUrl} download={`${asset.title}_concat.txt`}>下载拼接清单</a> : null}
                {asset.title.startsWith('final_film_') ? <div className="asset-card-meta"><span>渲染命令：{asset.renderCommand ?? `ffmpeg -i \"${asset.title}.mov\" -c copy \"${asset.title}_export.mov\"`}</span></div> : null}
                {asset.title.startsWith('final_film_') && asset.renderScriptUrl ? <a className="asset-card-open-link" href={asset.renderScriptUrl} download={`${asset.title}.sh`}>下载渲染脚本</a> : null}
                {asset.title.startsWith('final_film_') ? <button className="asset-card-open-link asset-card-copy-btn" type="button" onClick={async () => { await navigator.clipboard.writeText(asset.renderCommand ?? `ffmpeg -i \"${asset.title}.mov\" -c copy \"${asset.title}_export.mov\"`); setCopyStatus(`已复制：${asset.title}`) }}>复制渲染命令</button> : null}
                {asset.title.startsWith('final_film_') && copyStatus ? <div className="asset-card-meta"><span>{copyStatus}</span></div> : null}
                {asset.references ? (
                  <div className="asset-card-meta">
                    <span>引用：{asset.references.character ? '人物 ' : ''}{asset.references.background ? '背景 ' : ''}{asset.references.prop ? '物品' : ''}</span>
                  </div>
                ) : null}
              </div>
            </article>
          ))}

          {/* Asset Card 1: AI Generated Image */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/neon-forest/800/600"
                alt="Abstract cyan and magenta flow"
              />
              <span className="asset-card-badge">
                <span className="material-symbols-outlined asset-badge-icon">auto_awesome</span>
                AI Generated
              </span>
              <div className="asset-card-hover-actions">
                <button className="asset-hover-btn" type="button" aria-label="Edit">
                  <span className="material-symbols-outlined">edit</span>
                </button>
                <button className="asset-hover-btn" type="button" aria-label="Download">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Bioluminescent_Forest_01</h3>
              <div className="asset-card-meta">
                <span>4K • PNG</span>
                <span className="asset-card-size">2.4 MB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 2: Video */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/deep-space/800/600"
                alt="Deep space nebula visualization"
              />
              <div className="asset-card-video-overlay" />
              <span className="asset-card-video-badge">
                <span className="material-symbols-outlined">play_circle</span>
                00:15
              </span>
              <span className="asset-card-badge">
                AI Render
              </span>
              <div className="asset-card-hover-actions">
                <button className="asset-hover-btn" type="button" aria-label="Edit">
                  <span className="material-symbols-outlined">edit</span>
                </button>
                <button className="asset-hover-btn" type="button" aria-label="Download">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Synthetic_Dawn_Teaser</h3>
              <div className="asset-card-meta">
                <span>ProRes 422 • MOV</span>
                <span className="asset-card-size">142 MB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 3 */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/chrome-fluid/800/600"
                alt="Abstract fluid metallic texture"
              />
              <span className="asset-card-badge">AI Generated</span>
              <div className="asset-card-hover-actions">
                <button className="asset-hover-btn asset-hover-btn--more" type="button" aria-label="More options">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Chrome_Fluid_Nexus</h3>
              <div className="asset-card-meta">
                <span>8K • EXR</span>
                <span className="asset-card-size">45.8 MB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 4 */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/neon-city/800/600"
                alt="Cyberpunk city alley neon"
              />
              <span className="asset-card-badge">AI Generated</span>
              <div className="asset-card-hover-actions">
                <button className="asset-hover-btn asset-hover-btn--more" type="button" aria-label="More options">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Neon_District_Concept</h3>
              <div className="asset-card-meta">
                <span>4K • MP4</span>
                <span className="asset-card-size">8.1 MB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 5 */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/atmospheric/800/600"
                alt="Vibrant orange and purple gradient"
              />
              <span className="asset-card-badge">AI Generated</span>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Atmospheric_Glow_04</h3>
              <div className="asset-card-meta">
                <span>4K • JPG</span>
                <span className="asset-card-size">1.2 MB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 6 */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/digital-earth/800/600"
                alt="Satellite view of digital earth"
              />
              <span className="asset-card-badge">AI Generated</span>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Global_Data_Mesh</h3>
              <div className="asset-card-meta">
                <span>Video • MOV</span>
                <span className="asset-card-size">89 MB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 7 */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/geometric/800/600"
                alt="Colorful geometric patterns"
              />
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Abstract_Geometry_Alpha</h3>
              <div className="asset-card-meta">
                <span>8K • SVG</span>
                <span className="asset-card-size">340 KB</span>
              </div>
            </div>
          </article>

          {/* Asset Card 8 */}
          <article className="asset-card">
            <div className="asset-card-visual">
              <img
                src="https://picsum.photos/seed/neural-nodes/800/600"
                alt="Scientific node connection visual"
              />
              <span className="asset-card-badge">AI Generated</span>
            </div>
            <div className="asset-card-info">
              <h3 className="asset-card-title">Neural_Pathways_02</h3>
              <div className="asset-card-meta">
                <span>4K • MP4</span>
                <span className="asset-card-size">24 MB</span>
              </div>
            </div>
          </article>
        </div>
      </main>

      {/* Bottom Status Bar / Recent Tasks Footer */}
      <footer className="assets-statusbar">
        <div className="assets-statusbar-left">
          <div className="assets-storage-info">
            <div className="assets-storage-labels">
              <span>Storage Usage</span>
              <span className="assets-storage-value">1.2TB / 5TB</span>
            </div>
            <div className="assets-storage-bar">
              <div className="assets-storage-fill" />
            </div>
          </div>
          <div className="assets-statusbar-divider" />
          <div className="assets-processing-indicator">
            <div className="assets-processing-ring">
              <svg className="assets-ring-svg" viewBox="0 0 24 24">
                <circle className="assets-ring-bg" cx="12" cy="12" r="10" />
                <circle className="assets-ring-progress" cx="12" cy="12" r="10" />
              </svg>
              <span className="material-symbols-outlined assets-processing-icon">auto_awesome</span>
            </div>
            <div className="assets-processing-info">
              <span className="assets-processing-name">{projectTasks[0]?.taskType?.toUpperCase() ?? 'No active tasks'}</span>
              <span className="assets-processing-status">{projectTasks[0]?.summary ?? 'Project sync ready'}</span>
            </div>
          </div>
        </div>
        <div className="assets-statusbar-right">
          <button className="assets-sync-btn" type="button">
            <span className="material-symbols-outlined assets-sync-icon">sync</span>
            Cloud Sync Active
          </button>
          <button className="assets-icon-btn" type="button" aria-label="Collapse">
            <span className="material-symbols-outlined">keyboard_arrow_up</span>
          </button>
        </div>
      </footer>
    </div>
  )
}

export function TimelinePage() {
  const [timelineProjectTitle, setTimelineProjectTitle] = useState(readCurrentProjectTitle())
  const [timelineProjectStats, setTimelineProjectStats] = useState<{ assetCount: number; taskCount: number }>({ assetCount: 0, taskCount: 0 })
  const [timelineAssets, setTimelineAssets] = useState<StudioAsset[]>([])
  const [selectedTimelineAssetId, setSelectedTimelineAssetId] = useState<string | null>(null)
  const [timelineTasks, setTimelineTasks] = useState<ProjectTask[]>([])
  const [assemblyStatus, setAssemblyStatus] = useState('空闲')
  const [timelineCopyStatus, setTimelineCopyStatus] = useState('')

  useEffect(() => {
      const syncTimelineAssets = () => {
      const projectId = readCurrentProjectId()
      const nextAssets = readStudioAssets(projectId)
      setTimelineAssets(nextAssets)
      setSelectedTimelineAssetId((current) => current ?? nextAssets[0]?.id ?? null)
      readProjectAssets(projectId).then((assets) => {
        if (assets.length === 0) return
        setTimelineAssets(assets)
        setSelectedTimelineAssetId((current) => current ?? assets[0]?.id ?? null)
      }).catch(() => undefined)
      readProjectTasks(projectId).then(setTimelineTasks).catch(() => undefined)
      readCurrentProject().then((project) => {
        if (project) {
          setTimelineProjectTitle(project.title)
          setTimelineProjectStats({ assetCount: project.assetCount ?? 0, taskCount: project.taskCount ?? 0 })
        }
      }).catch(() => undefined)
    }

    syncTimelineAssets()
    window.addEventListener('focus', syncTimelineAssets)
    window.addEventListener('storage', syncTimelineAssets)
    window.addEventListener(PROJECT_CHANGE_EVENT, syncTimelineAssets)
    window.addEventListener(STUDIO_ASSET_EVENT, syncTimelineAssets)

    return () => {
      window.removeEventListener('focus', syncTimelineAssets)
      window.removeEventListener('storage', syncTimelineAssets)
      window.removeEventListener(PROJECT_CHANGE_EVENT, syncTimelineAssets)
      window.removeEventListener(STUDIO_ASSET_EVENT, syncTimelineAssets)
    }
  }, [])

  const featuredAsset = timelineAssets.find((asset) => asset.id === selectedTimelineAssetId) ?? timelineAssets[0]
  const timelineClips = timelineAssets.slice(0, 3)
  const finalFilmAsset = timelineAssets.find((asset) => asset.title.startsWith('final_film_'))

  const handleAssembleTimeline = async () => {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787'
    const projectId = readCurrentProjectId()
    setAssemblyStatus('组装中...')

    try {
      const response = await fetch(`${apiBaseUrl}/api/projects/${projectId}/assemble`, { method: 'POST' })
      const result = (await response.json()) as { ok?: boolean; task?: { status?: string; summary?: string }; asset?: StudioAsset }
      if (!response.ok || !result.ok || !result.task) {
        throw new Error('组装失败')
      }
      if (result.asset) {
        writeStudioAsset(result.asset)
      }
      setAssemblyStatus(result.task.summary ?? result.task.status ?? '组装中...')
      readProjectTasks().then(setTimelineTasks).catch(() => undefined)
    } catch (cause) {
      setAssemblyStatus(cause instanceof Error ? cause.message : '组装失败')
    }
  }

  return (
    <div className="timeline-shell">
      {/* Fixed Top Nav */}
      <nav className="timeline-topnav">
        <h1 className="timeline-topnav-brand">Neon Observatory</h1>
        <div className="timeline-topnav-links">
          <Link to="/storyboard">分镜</Link>
          <Link to="/timeline" className="nav-active">时间线</Link>
          <Link to="/assets">资产</Link>
          <button type="button">导出</button>
        </div>
        <div className="timeline-topnav-actions">
          <ProjectSwitcher />
          <button className="timeline-generate-btn" type="button">
            <span className="material-symbols-outlined">auto_videocam</span>
            生成短片
          </button>
          <div className="timeline-topnav-icons">
            <span className="material-symbols-outlined icon-btn" role="button" tabIndex={0} aria-label="Settings">settings</span>
            <span className="material-symbols-outlined icon-btn" role="button" tabIndex={0} aria-label="Account">account_circle</span>
          </div>
        </div>
      </nav>

      {/* Left Studio Sidebar */}
      <aside className="timeline-sidebar">
        <div className="timeline-studio-card">
          <div className="timeline-studio-avatar">
            <span className="material-symbols-outlined">analytics</span>
          </div>
          <div className="timeline-studio-info">
            <p className="timeline-studio-name">{timelineProjectTitle}</p>
            <p className="timeline-studio-label">{timelineTasks[0]?.summary ?? 'AI 时间线助手'}</p>
          </div>
        </div>
        <button className="timeline-new-scene-btn" type="button">
          <span className="material-symbols-outlined">add</span>
            新建场景
        </button>
        <nav className="timeline-sidebar-nav">
          <div className="timeline-nav-item">
            <span className="material-symbols-outlined">edit_note</span>
            草稿
          </div>
          <div className="timeline-nav-item">
            <span className="material-symbols-outlined">movie_filter</span>
            场景
          </div>
          <div className="timeline-nav-item">
            <span className="material-symbols-outlined">graphic_eq</span>
            音频
          </div>
          <div className="timeline-nav-item">
            <span className="material-symbols-outlined">auto_awesome</span>
            特效
          </div>
          <div className="timeline-nav-item">
            <span className="material-symbols-outlined">folder_open</span>
            资产库
          </div>
        </nav>
        <div className="timeline-sidebar-footer">
          <div className="timeline-footer-link">
            <span className="material-symbols-outlined">help_outline</span>
            帮助
          </div>
          <div className="timeline-footer-link">
            <span className="material-symbols-outlined" style={{ color: '#22c55e' }}>sensors</span>
            <span>状态</span>
          </div>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="timeline-main">
        {/* Top Workspace Area */}
        <div className="timeline-workspace">
          {/* Center: Video Player */}
          <section className="timeline-player-section">
            <div className="timeline-player-wrapper">
              <img
                src={featuredAsset?.url ?? 'https://picsum.photos/seed/neon-cyberpunk/1280/720'}
                alt={featuredAsset?.title ?? 'Cinematic preview - neon cyberpunk cityscape'}
                className="timeline-player-image"
              />
              {/* Player HUD Overlays */}
              <div className="timeline-player-hud">
                <div className="timeline-hud-controls">
                    <button className="timeline-play-btn" type="button" aria-label="播放">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                  </button>
                  <div className="timeline-time-display">02:45 / 05:12</div>
                </div>
                <div className="timeline-hud-right">
                  <span className="material-symbols-outlined timeline-hud-icon" role="button" tabIndex={0} aria-label="音量">volume_up</span>
                  <span className="material-symbols-outlined timeline-hud-icon" role="button" tabIndex={0} aria-label="全屏">fullscreen</span>
                </div>
              </div>
              <div className="timeline-progress-bar">
                <div className="timeline-progress-fill" style={{ width: '45%' }} />
              </div>
            </div>
            {/* Metadata Row */}
            <div className="timeline-metadata-row">
              <div className="timeline-metadata-tags">
                <span className="timeline-tag">{featuredAsset ? `${featuredAsset.type.toUpperCase()} · ${featuredAsset.source === 'real' ? '真实承接' : '本地承接'}` : '4K · 60 FPS'}</span>
                <span className="timeline-tag">{featuredAsset?.title?.startsWith('final_film_') ? '最终成片结果' : featuredAsset?.title ?? 'ProRes 4444'}</span>
                {featuredAsset?.status ? <span className="timeline-tag">状态：{featuredAsset.status}</span> : null}
                {featuredAsset?.hasAudio ? <span className="timeline-tag">内建音频</span> : null}
                {featuredAsset?.references ? <span className="timeline-tag">引用：{featuredAsset.references.character ? '人' : ''}{featuredAsset.references.background ? '景' : ''}{featuredAsset.references.prop ? '物' : ''}</span> : null}
                {featuredAsset?.title?.startsWith('final_film_') ? <span className="timeline-tag">最终成片 · {featuredAsset.format ?? 'MOV'} · {featuredAsset.duration ?? '05:12'}</span> : null}
              </div>
              <div className="timeline-metadata-actions">
                  <button className="timeline-action-icon-btn" type="button" aria-label="撤销">
                  <span className="material-symbols-outlined">undo</span>
                </button>
                  <button className="timeline-action-icon-btn" type="button" aria-label="重做">
                  <span className="material-symbols-outlined">redo</span>
                </button>
              </div>
            </div>
            {finalFilmAsset ? (
              <div className="timeline-final-film-summary">
                <p className="timeline-final-film-label">最终成片结果</p>
                <strong>{finalFilmAsset.title}</strong>
                <p className="timeline-final-film-meta">{finalFilmAsset.meta}</p>
                <p className="timeline-final-film-meta">{finalFilmAsset.format ?? 'MOV'} · {finalFilmAsset.duration ?? '05:12'} · {finalFilmAsset.fileSize ?? '未知大小'} · {finalFilmAsset.clipCount ?? 0} 个片段 · {finalFilmAsset.exportProfile ?? '时间线组装'}</p>
                {finalFilmAsset.clipSummary ? <p className="timeline-final-film-meta">片段摘要：{finalFilmAsset.clipSummary}</p> : null}
                <a className="asset-card-open-link" href={finalFilmAsset.url} target="_blank" rel="noreferrer">打开最终成片文件</a>
                {finalFilmAsset.manifestUrl ? <a className="asset-card-open-link" href={finalFilmAsset.manifestUrl} download={`${finalFilmAsset.title}.json`}>下载导出清单</a> : null}
                {finalFilmAsset.concatListUrl ? <a className="asset-card-open-link" href={finalFilmAsset.concatListUrl} download={`${finalFilmAsset.title}_concat.txt`}>下载拼接清单</a> : null}
                <p className="timeline-final-film-meta">渲染命令：{finalFilmAsset.renderCommand ?? `ffmpeg -i \"${finalFilmAsset.title}.mov\" -c copy \"${finalFilmAsset.title}_export.mov\"`}</p>
                {finalFilmAsset.renderScriptUrl ? <a className="asset-card-open-link" href={finalFilmAsset.renderScriptUrl} download={`${finalFilmAsset.title}.sh`}>下载渲染脚本</a> : null}
                <button className="asset-card-open-link asset-card-copy-btn" type="button" onClick={async () => { await navigator.clipboard.writeText(finalFilmAsset.renderCommand ?? `ffmpeg -i \"${finalFilmAsset.title}.mov\" -c copy \"${finalFilmAsset.title}_export.mov\"`); setTimelineCopyStatus('已复制最终成片渲染命令') }}>复制渲染命令</button>
                {timelineCopyStatus ? <p className="timeline-final-film-meta">{timelineCopyStatus}</p> : null}
              </div>
            ) : null}
          </section>

          {/* Right: Audio Fine-Tuning Panel */}
          <aside className="timeline-audio-panel">
            <h3 className="timeline-audio-title">音频微调</h3>
            
            {/* Voice Selection */}
                  <div className="timeline-voice-section">
              <label className="timeline-label">对白主轨</label>
              <div className="timeline-select-wrapper">
                <select className="timeline-select">
                  <option>Aether（深度合成）</option>
                  <option>Luna（轻柔低语）</option>
                  <option>Nova（明亮有力）</option>
                </select>
                <span className="material-symbols-outlined timeline-select-icon">expand_more</span>
              </div>
            </div>

            {/* Voice Controls */}
            <div className="timeline-voice-controls">
              <div className="timeline-slider-group">
                <div className="timeline-slider-header">
                  <span className="timeline-slider-label">音高</span>
                  <span className="timeline-slider-value">+12%</span>
                </div>
                <input className="timeline-slider" type="range" min="0" max="100" defaultValue="60" />
              </div>
              <div className="timeline-slider-group">
                <div className="timeline-slider-header">
                  <span className="timeline-slider-label">速度</span>
                  <span className="timeline-slider-value">1.0x</span>
                </div>
                <input className="timeline-slider" type="range" min="0" max="100" defaultValue="50" />
              </div>
              <div className="timeline-slider-group">
                <div className="timeline-slider-header">
                  <span className="timeline-slider-label">音量</span>
                  <span className="timeline-slider-value">85%</span>
                </div>
                <input className="timeline-slider" type="range" min="0" max="100" defaultValue="85" />
              </div>
            </div>

            {/* BGM Section */}
              <div className="timeline-bgm-section">
                <label className="timeline-label">氛围音乐（BGM）</label>
                <div className="timeline-bgm-card">
                <div className="timeline-bgm-card-header">
                  <span className="timeline-bgm-name">午夜赛博律动</span>
                  <span className="material-symbols-outlined timeline-bgm-icon" style={{ fontVariationSettings: "'FILL' 1" }}>music_note</span>
                </div>
                  <span className="timeline-bgm-meta">合成波 · 124 BPM</span>
              </div>
              <div className="timeline-auto-duck">
                <div className="timeline-checkbox-indicator">
                  <div className="timeline-checkbox-dot" />
                </div>
                  <span className="timeline-auto-duck-label">启用自动压低背景音</span>
              </div>
            </div>

            {/* Export Button */}
              <div className="timeline-export-section">
                <button className="timeline-export-btn" type="button" onClick={handleAssembleTimeline}>
                  导出最终成片
                </button>
                <p className="timeline-export-meta">{featuredAsset ? `当前承接 ${timelineProjectStats.assetCount} 个生成资产 · ${timelineProjectStats.taskCount} 条任务记录` : '预计渲染时间：04:12'}</p>
                <p className="timeline-export-meta">组装状态：{assemblyStatus}</p>
              </div>
            </aside>
          </div>

        {/* Multi-track Timeline Area */}
        <section className="timeline-tracks-section">
          {/* Timeline Headers */}
          <div className="timeline-tracks-header">
                <div className="timeline-track-name-header">轨道名称</div>
            <div className="timeline-time-markers">
              <span>00:00</span>
              <span>01:00</span>
              <span>02:00</span>
              <span>03:00</span>
              <span>04:00</span>
              <span>05:00</span>
            </div>
          </div>
          <div className="timeline-tracks-content">
            <div className="timeline-tracks-inner">
              {/* Video Track */}
              <div className="timeline-track-row">
                <div className="timeline-track-label">视频</div>
                <div className="timeline-track-clips">
                  {/* Playhead */}
                  <div className="timeline-playhead" />
                  {timelineClips.length > 0 ? timelineClips.map((asset) => (
                    <button className={`timeline-clip timeline-clip-video${featuredAsset?.id === asset.id ? ' timeline-clip--active' : ''}`} key={asset.id} type="button" onClick={() => setSelectedTimelineAssetId(asset.id)}>
                      <img src={asset.url} alt={asset.title} className="timeline-clip-image" />
                      <span className="timeline-clip-label">{asset.type === 'video' && (asset.hasAudio || asset.source === 'real') ? `Built-in Audio · ${asset.meta}` : asset.meta || asset.title}</span>
                    </button>
                  )) : (
                    <div className="timeline-clip timeline-clip-video">
                      <img
                        src="https://picsum.photos/seed/cyber-alley/192/108"
                        alt="Scene 01 - Cyberpunk alley"
                        className="timeline-clip-image"
                      />
                      <span className="timeline-clip-label">Scene_01</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Dialogue Track */}
              <div className="timeline-track-row">
                <div className="timeline-track-label">对白</div>
                <div className="timeline-track-clips">
                  <div className="timeline-clip timeline-clip-dialogue" style={{ marginLeft: '10%', width: '30%' }}>
                    <div className="timeline-waveform timeline-waveform-primary">
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '60%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '70%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '60%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '70%' }} />
                    </div>
                    <span className="timeline-clip-label">VO_AETHER_01.WAV</span>
                  </div>
                </div>
              </div>

              {/* BGM Track */}
              <div className="timeline-track-row">
                <div className="timeline-track-label">背景音乐</div>
                <div className="timeline-track-clips">
                  <div className="timeline-clip timeline-clip-bgm" style={{ width: '80%' }}>
                    <div className="timeline-waveform timeline-waveform-secondary">
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '30%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '50%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '20%' }} />
                      <div className="timeline-waveform-bar" style={{ height: '40%' }} />
                    </div>
                    <span className="timeline-clip-label">Midnight_Cybernetics_Main_Loop.mp3</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export function SettingsPage() {
  const { signOut } = useAuth()

  return (
    <div className="settings-shell">
      {/* Fixed Top Nav Bar */}
      <header className="settings-topnav">
        <div className="settings-topnav-left">
          <span className="settings-brand">Neon Observatory</span>
          <nav className="settings-topnav-nav">
            <button type="button" className="settings-nav-link">发现</button>
            <button type="button" className="settings-nav-link">实验室</button>
            <Link className="settings-nav-link settings-nav-link--active" to="/settings">设置</Link>
          </nav>
        </div>
        <div className="settings-topnav-right">
          <button className="settings-icon-btn" type="button" aria-label="Notifications">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button className="settings-icon-btn" type="button" aria-label="Account">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <div className="settings-content-wrapper">
        {/* Left App Sidebar */}
        <aside className="settings-sidebar">
          <div className="settings-sidebar-header">
            <h2 className="settings-sidebar-brand">AI 工作室</h2>
            <p className="settings-sidebar-sub">创作模式</p>
          </div>
          
          <nav className="settings-sidebar-nav">
            <Link className="settings-sidebar-nav-item" to="/dashboard">
              <span className="material-symbols-outlined">dashboard</span>
              <span>总览</span>
            </Link>
            <Link to="/projects" className="settings-sidebar-nav-item">
              <span className="material-symbols-outlined">folder_open</span>
              <span>项目</span>
            </Link>
            <Link className="settings-sidebar-nav-item" to="/assets">
              <span className="material-symbols-outlined">perm_media</span>
              <span>资产</span>
            </Link>
            <Link className="settings-sidebar-nav-item settings-sidebar-nav-item--active" to="/settings">
              <span className="material-symbols-outlined">settings</span>
              <span>设置</span>
            </Link>
          </nav>
          
          <button className="settings-new-project-btn" type="button">
            <span className="material-symbols-outlined">add</span>
              <span>新建项目</span>
          </button>
          
          <div className="settings-sidebar-footer">
            <button type="button" className="settings-sidebar-nav-item">
              <span className="material-symbols-outlined">help</span>
              <span>支持</span>
            </button>
            <button type="button" className="settings-sidebar-nav-item" onClick={signOut}>
              <span className="material-symbols-outlined">logout</span>
              <span>退出</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="settings-main">
          {/* Profile Header Card */}
          <section className="settings-profile-header">
            <div className="settings-profile-aura" aria-hidden="true" />
            <div className="settings-profile-avatar-wrapper">
              <div className="settings-profile-avatar">
                <img
                  src="https://picsum.photos/seed/architect-profile/256/256"
                  alt="头像"
                />
              </div>
              <div className="settings-profile-avatar-badge">
                <span className="material-symbols-outlined">verified</span>
              </div>
            </div>
            <div className="settings-profile-info">
              <div className="settings-profile-name-row">
                <h1 className="settings-profile-name">架构师 Alpha</h1>
                <span className="settings-profile-badge">已认证</span>
              </div>
              <p className="settings-profile-meta">首席系统设计师 · 加入于 2023 年 10 月</p>
            </div>
            <div className="settings-profile-actions">
              <button className="settings-btn settings-btn--secondary" type="button">编辑资料</button>
            </div>
          </section>

          {/* Bento Grid Content */}
          <div className="settings-bento-grid">
            {/* Subscription & Credits Card */}
            <div className="settings-plan-card settings-plan-card--wide">
              <div className="settings-plan-header">
                <div>
                  <h3 className="settings-plan-label">当前套餐</h3>
                  <h2 className="settings-plan-name">Cosmic Master 套餐</h2>
                </div>
                <span className="material-symbols-outlined settings-plan-icon">auto_awesome</span>
              </div>
              <div className="settings-plan-body">
                <div className="settings-credits-section">
                  <div className="settings-credits-header">
                      <span className="settings-credits-label">每月 AI 积分</span>
                    <span className="settings-credits-count">
                      <span className="settings-credits-value">450</span> / 1000 积分
                    </span>
                  </div>
                  <div className="settings-progress-bar">
                    <div className="settings-progress-fill" style={{ width: '45%' }} />
                  </div>
                </div>
                <div className="settings-plan-actions">
                  <button className="settings-btn settings-btn--primary" type="button">
                    <span className="material-symbols-outlined">bolt</span>
                    充值
                  </button>
                  <button className="settings-btn settings-btn--outline" type="button">更改套餐</button>
                </div>
              </div>
            </div>

            {/* Referral Program Card */}
            <div className="settings-referral-card">
              <div className="settings-referral-aura" aria-hidden="true" />
              <div className="settings-referral-icon">
                <span className="material-symbols-outlined">celebration</span>
              </div>
              <h3 className="settings-referral-title">邀请计划</h3>
              <p className="settings-referral-desc">
                邀请创作者加入工作室，立即获得 50 点额外积分。
              </p>
              <button className="settings-btn settings-btn--referral" type="button">
                立即邀请
              </button>
            </div>

            {/* Usage Analytics Card */}
            <div className="settings-analytics-card">
              <div className="settings-analytics-header">
                <div>
                  <h3 className="settings-analytics-title">使用分析</h3>
                  <p className="settings-analytics-subtitle">最近 30 天的积分消耗</p>
                </div>
                <div className="settings-analytics-tabs">
                  <button className="settings-analytics-tab settings-analytics-tab--active" type="button">30D</button>
                  <button className="settings-analytics-tab" type="button">90D</button>
                </div>
              </div>
              <div className="settings-chart">
                <div className="settings-chart-grid" aria-hidden="true">
                  <div className="settings-chart-line" />
                  <div className="settings-chart-line" />
                  <div className="settings-chart-line" />
                  <div className="settings-chart-line" />
                </div>
                <div className="settings-chart-bars">
                  <div className="settings-chart-bar" style={{ height: '40%' }} />
                  <div className="settings-chart-bar" style={{ height: '65%' }} />
                  <div className="settings-chart-bar" style={{ height: '45%' }} />
                  <div className="settings-chart-bar settings-chart-bar--highlight" style={{ height: '85%' }} />
                  <div className="settings-chart-bar" style={{ height: '30%' }} />
                  <div className="settings-chart-bar" style={{ height: '20%' }} />
                  <div className="settings-chart-bar" style={{ height: '55%' }} />
                  <div className="settings-chart-bar settings-chart-bar--accent" style={{ height: '95%' }} />
                  <div className="settings-chart-bar" style={{ height: '70%' }} />
                  <div className="settings-chart-bar" style={{ height: '40%' }} />
                  <div className="settings-chart-bar" style={{ height: '35%' }} />
                  <div className="settings-chart-bar" style={{ height: '60%' }} />
                  <div className="settings-chart-bar" style={{ height: '80%' }} />
                  <div className="settings-chart-bar" style={{ height: '15%' }} />
                  <div className="settings-chart-bar" style={{ height: '45%' }} />
                </div>
              </div>
            </div>

            {/* Settings Tabs Form Area */}
            <div className="settings-form-card">
              <div className="settings-tabs">
                  <button className="settings-tab settings-tab--active" type="button">
                    <span className="material-symbols-outlined">settings</span>
                    通用
                  </button>
                <button className="settings-tab" type="button">
                  <span className="material-symbols-outlined">security</span>
                    安全
                </button>
                <button className="settings-tab" type="button">
                  <span className="material-symbols-outlined">receipt_long</span>
                    账单记录
                </button>
                <button className="settings-tab" type="button">
                  <span className="material-symbols-outlined">key</span>
                    API 密钥
                </button>
              </div>
              <div className="settings-form-body">
                <div className="settings-form-grid">
                  <div className="settings-form-col">
                    <div className="settings-form-group">
                      <label className="settings-form-label" htmlFor="display-name">显示名称</label>
                      <input
                        id="display-name"
                        className="settings-form-input"
                        type="text"
                        defaultValue="架构师 Alpha"
                      />
                    </div>
                    <div className="settings-form-group">
                      <label className="settings-form-label" htmlFor="email">邮箱地址</label>
                      <input
                        id="email"
                        className="settings-form-input"
                        type="email"
                        defaultValue="alpha@neon-observatory.ai"
                      />
                    </div>
                  </div>
                  <div className="settings-form-col">
                    <div className="settings-form-group">
                      <label className="settings-form-label" htmlFor="workspace-url">工作区地址</label>
                      <div className="settings-url-input">
                        <span className="settings-url-prefix">neon.ai/</span>
                        <input
                          id="workspace-url"
                          className="settings-form-input settings-form-input--url"
                          type="text"
                          defaultValue="architect-alpha"
                        />
                      </div>
                    </div>
                    <div className="settings-toggle-group">
                      <div className="settings-toggle-info">
                        <h4 className="settings-toggle-label">公开主页</h4>
                        <p className="settings-toggle-desc">允许其他人查看你的工作室主页</p>
                      </div>
                      <div className="settings-toggle">
                        <div className="settings-toggle-knob" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="settings-form-footer">
                  <button className="settings-btn settings-btn--primary" type="button">保存更改</button>
                </div>
              </div>
            </div>
          </div>

          {/* Footer spacer */}
          <div className="settings-footer-space" />
        </main>
      </div>
    </div>
  )
}
