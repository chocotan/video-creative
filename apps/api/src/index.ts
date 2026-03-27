import { DurableObject, WorkflowEntrypoint } from 'cloudflare:workers'
import type { WorkflowEvent, WorkflowStep } from 'cloudflare:workers'

export interface Env {
  APP_NAME: string
  APP_ENV: string
  ARK_API_KEY?: string
  ARK_IMAGE_MODEL?: string
  ARK_VIDEO_MODEL?: string
  ARK_TEXT_MODEL?: string
  SPEECH_APP_ID?: string
  SPEECH_ACCESS_TOKEN?: string
  DB: D1Database
  ASSETS: R2Bucket
  GENERATE_QUEUE: Queue<unknown>
  PROJECT_SESSIONS: DurableObjectNamespace<ProjectSessionDO>
  FILM_WORKFLOW: Workflow
}

export class ProjectSessionDO extends DurableObject<Env> {
  async fetch(): Promise<Response> {
    return Response.json({ ok: true, scope: 'project-session', message: 'bootstrap ready' })
  }
}

export class FilmWorkflow extends WorkflowEntrypoint<Env, Record<string, unknown>> {
  async run(_event: WorkflowEvent<Record<string, unknown>>, _step: WorkflowStep): Promise<{ ok: boolean }> {
    return { ok: true }
  }
}

const json = (data: unknown, init?: ResponseInit) => Response.json(data, init)

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
}

interface LoginPayload {
  email?: string
}

interface GeneratePayload {
  mode?: 'image' | 'video' | 'edit'
  prompt?: string
  imageUrl?: string
  referenceImages?: string[]
}

interface ArkImageGenerationResponse {
  data?: Array<{ url?: string }>
  error?: { message?: string }
}

interface ArkVideoTaskResponse {
  id?: string
  task_id?: string
  status?: string
  state?: string
  output?: { video_url?: string; url?: string }
  content?: Array<{ type?: string; video_url?: { url?: string } }>
  error?: { message?: string }
}

interface TTSSubmitResponse {
  task_id?: string
  task_status?: number
  error?: string
  message?: string
}

interface TTSQueryResponse {
  task_id?: string
  task_status?: number
  audio_url?: string
  error?: string
  message?: string
}

interface ArkChatCompletionResponse {
  choices?: Array<{ message?: { content?: string } }>
  error?: { message?: string }
}

interface ProjectAssetPayload {
  id?: string
  title?: string
  type?: 'image' | 'video' | 'edit'
  url?: string
  meta?: string
  createdAt?: string
  status?: string
  source?: string
  hasAudio?: boolean
  duration?: string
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

interface ProjectTaskRecord {
  id: string
  projectId: string
  taskType: 'image' | 'video' | 'edit'
  status: string
  summary: string
  createdAt: string
}

interface ProjectRecord {
  id: string
  title: string
  kind: string
  createdAt: string
  assetCount?: number
  taskCount?: number
}

interface CreateProjectPayload {
  title?: string
}

interface AuthPayload {
  email?: string
  password?: string
}

interface StoryboardRecord {
  projectId: string
  scenes: Array<{ id: string; title: string; text: string }>
  updatedAt: string
}

const projectAssetStore = new Map<string, ProjectAssetPayload[]>()
const projectTaskStore = new Map<string, ProjectTaskRecord[]>()
const userCredentialStore = new Map<string, { userId: string; email: string; passwordHash: string; createdAt: string }>()
const projectStore = new Map<string, ProjectRecord>([
  ['default-project', { id: 'default-project', title: 'Project Synthetic Dawn', kind: 'studio', createdAt: new Date().toISOString() }],
])
const storyboardStore = new Map<string, StoryboardRecord>()

async function readProjectStoryboard(env: Env, projectId: string): Promise<StoryboardRecord | null> {
  try {
    const result = await env.DB.prepare(
      `SELECT project_id as projectId, scenes_json, updated_at as updatedAt FROM project_storyboards WHERE project_id = ?`,
    ).bind(projectId).first<{ projectId: string; scenes_json: string; updatedAt: string }>()

    if (!result) return storyboardStore.get(projectId) ?? null

    return {
      projectId: result.projectId,
      scenes: JSON.parse(result.scenes_json) as StoryboardRecord['scenes'],
      updatedAt: result.updatedAt,
    }
  } catch {
    return storyboardStore.get(projectId) ?? null
  }
}

async function writeProjectStoryboard(env: Env, record: StoryboardRecord): Promise<void> {
  try {
    await env.DB.prepare(
      `INSERT OR REPLACE INTO project_storyboards (project_id, scenes_json, updated_at) VALUES (?, ?, ?)`,
    ).bind(record.projectId, JSON.stringify(record.scenes), record.updatedAt).run()
  } catch {
    storyboardStore.set(record.projectId, record)
    return
  }

  storyboardStore.set(record.projectId, record)
}

async function listProjects(env: Env): Promise<ProjectRecord[]> {
  try {
    const result = await env.DB.prepare(
      `SELECT
          p.id,
          p.title,
          p.kind,
          p.created_at as createdAt,
          (SELECT COUNT(*) FROM project_asset_records par WHERE par.project_id = p.id) as assetCount,
          (SELECT COUNT(*) FROM generation_tasks gt WHERE gt.project_id = p.id) as taskCount
       FROM projects p
       ORDER BY p.created_at DESC
       LIMIT 20`,
    ).all<ProjectRecord>()

    if (result.results.length > 0) return result.results
  } catch {
    // fall through to in-memory store
  }

  return Array.from(projectStore.values()).map((project) => ({
    ...project,
    assetCount: projectAssetStore.get(project.id)?.length ?? 0,
    taskCount: projectTaskStore.get(project.id)?.length ?? 0,
  }))
}

async function createProjectRecord(env: Env, title: string): Promise<ProjectRecord> {
  const project = {
    id: crypto.randomUUID(),
    title,
    kind: 'studio',
    createdAt: new Date().toISOString(),
  } satisfies ProjectRecord

  try {
    await env.DB.prepare(
      `INSERT INTO projects (id, user_id, title, kind, created_at, updated_at)
       VALUES (?, 'local-user', ?, ?, ?, ?)`,
    )
      .bind(project.id, project.title, project.kind, project.createdAt, project.createdAt)
      .run()
  } catch {
    projectStore.set(project.id, project)
    return project
  }

  projectStore.set(project.id, project)
  return project
}

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function getCredentialByEmail(env: Env, email: string) {
  try {
    const result = await env.DB.prepare(
      `SELECT user_id as userId, email, password_hash as passwordHash, created_at as createdAt FROM user_credentials WHERE email = ?`,
    ).bind(email).first<{ userId: string; email: string; passwordHash: string; createdAt: string }>()
    return result ?? Array.from(userCredentialStore.values()).find((entry) => entry.email === email) ?? null
  } catch {
    return Array.from(userCredentialStore.values()).find((entry) => entry.email === email) ?? null
  }
}

async function createCredential(env: Env, email: string, password: string) {
  const existing = await getCredentialByEmail(env, email)
  if (existing) {
    throw new Error('该邮箱已注册')
  }

  const credential = {
    userId: crypto.randomUUID(),
    email,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
  }

  try {
    await env.DB.prepare(`INSERT INTO users (id, email, created_at) VALUES (?, ?, ?)`).bind(credential.userId, credential.email, credential.createdAt).run()
    await env.DB.prepare(`INSERT INTO user_credentials (user_id, email, password_hash, created_at) VALUES (?, ?, ?, ?)`).bind(credential.userId, credential.email, credential.passwordHash, credential.createdAt).run()
  } catch {
    userCredentialStore.set(credential.userId, credential)
    return credential
  }

  userCredentialStore.set(credential.userId, credential)
  return credential
}

async function listProjectAssets(env: Env, projectId: string): Promise<ProjectAssetPayload[]> {
  try {
    const result = await env.DB.prepare(
      `SELECT id, title, asset_type as type, asset_url as url, meta, created_at as createdAt
              , status, source, has_audio as hasAudio, duration, format, clip_count as clipCount, export_profile as exportProfile, clip_summary as clipSummary, manifest_url as manifestUrl, render_command as renderCommand, render_script_url as renderScriptUrl, concat_list_url as concatListUrl, references_json
       FROM project_asset_records
       WHERE project_id = ?
       ORDER BY created_at DESC
       LIMIT 20`,
    )
      .bind(projectId)
      .all<ProjectAssetPayload>()

    return result.results.map((asset) => ({
      ...asset,
      references: typeof (asset as ProjectAssetPayload & { references_json?: string }).references_json === 'string'
        ? JSON.parse((asset as ProjectAssetPayload & { references_json?: string }).references_json || '{}')
        : undefined,
    }))
  } catch {
    return projectAssetStore.get(projectId) ?? []
  }
}

async function upsertProjectAsset(env: Env, projectId: string, payload: ProjectAssetPayload): Promise<ProjectAssetPayload[]> {
  try {
    await env.DB.prepare(
      `INSERT OR REPLACE INTO project_asset_records (id, project_id, title, asset_type, asset_url, meta, created_at, status, source, has_audio, duration, format, clip_count, export_profile, clip_summary, manifest_url, render_command, render_script_url, concat_list_url, references_json)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        payload.id,
        projectId,
        payload.title,
        payload.type,
        payload.url,
        payload.meta ?? null,
        payload.createdAt,
        payload.status ?? null,
        payload.source ?? null,
        payload.hasAudio ? 1 : 0,
        payload.duration ?? null,
        payload.format ?? null,
        payload.clipCount ?? null,
        payload.exportProfile ?? null,
        payload.clipSummary ?? null,
        payload.manifestUrl ?? null,
        payload.renderCommand ?? null,
        payload.renderScriptUrl ?? null,
        payload.concatListUrl ?? null,
        payload.references ? JSON.stringify(payload.references) : null,
      )
      .run()

    return listProjectAssets(env, projectId)
  } catch {
    const current = projectAssetStore.get(projectId) ?? []
    const next = [payload, ...current.filter((asset) => asset.id !== payload.id)].slice(0, 20)
    projectAssetStore.set(projectId, next)
    return next
  }
}

async function listProjectTasks(env: Env, projectId: string): Promise<ProjectTaskRecord[]> {
  try {
    const result = await env.DB.prepare(
      `SELECT id, project_id as projectId, task_type as taskType, status,
              COALESCE(json_extract(output_json, '$.summary'), 'Pending task') as summary,
              created_at as createdAt
       FROM generation_tasks
       WHERE project_id = ?
       ORDER BY created_at DESC
       LIMIT 20`,
    ).bind(projectId).all<ProjectTaskRecord>()

    return result.results
  } catch {
    return projectTaskStore.get(projectId) ?? []
  }
}

async function insertProjectTask(env: Env, task: ProjectTaskRecord, prompt: string): Promise<ProjectTaskRecord[]> {
  try {
    await env.DB.prepare(
      `INSERT INTO generation_tasks (id, project_id, task_type, provider, status, input_json, output_json, created_at, updated_at)
       VALUES (?, ?, ?, 'placeholder', ?, ?, ?, ?, ?)`,
    )
      .bind(
        task.id,
        task.projectId,
        task.taskType,
        task.status,
        JSON.stringify({ prompt }),
        JSON.stringify({ summary: task.summary }),
        task.createdAt,
        task.createdAt,
      )
      .run()

    return listProjectTasks(env, task.projectId)
  } catch {
    const current = projectTaskStore.get(task.projectId) ?? []
    const next = [task, ...current].slice(0, 20)
    projectTaskStore.set(task.projectId, next)
    return next
  }
}

async function generateArkImage(env: Env, prompt: string, imageInput?: string | string[]): Promise<string> {
  if (!env.ARK_API_KEY) {
    throw new Error('ARK_API_KEY is not configured')
  }

  const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.ARK_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.ARK_IMAGE_MODEL || 'doubao-seedream-5-0-260128',
      prompt,
      image: imageInput,
      sequential_image_generation: 'disabled',
      response_format: 'url',
      size: '2K',
      stream: false,
      watermark: true,
    }),
  })

  const result = (await response.json()) as ArkImageGenerationResponse

  if (!response.ok) {
    throw new Error(result.error?.message || 'ARK image generation failed')
  }

  const generatedUrl = result.data?.[0]?.url
  if (!generatedUrl) {
    throw new Error('ARK image generation returned no image URL')
  }

  return generatedUrl
}

async function createArkVideoTask(env: Env, prompt: string, imageUrls: string[]): Promise<{ taskId: string; status: string; multiImageReduced: boolean }> {
  if (!env.ARK_API_KEY) {
    throw new Error('ARK_API_KEY is not configured')
  }

  const primaryImageUrl = imageUrls[0]
  const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.ARK_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.ARK_VIDEO_MODEL || 'doubao-seedance-1-5-pro-251215',
      generate_audio: true,
      content: [
        { type: 'text', text: `${prompt} --duration 5 --camerafixed false --watermark true` },
        { type: 'image_url', image_url: { url: primaryImageUrl } },
      ],
    }),
  })

  const result = (await response.json()) as ArkVideoTaskResponse
  if (!response.ok) {
    throw new Error(result.error?.message || 'ARK video task creation failed')
  }

  const taskId = result.id || result.task_id
  if (!taskId) {
    throw new Error('ARK video task creation returned no task id')
  }

  return { taskId, status: result.status || result.state || 'queued', multiImageReduced: imageUrls.length > 1 }
}

async function queryArkVideoTask(env: Env, taskId: string): Promise<{ status: string; assetUrl?: string }> {
  if (!env.ARK_API_KEY) {
    throw new Error('ARK_API_KEY is not configured')
  }

  const response = await fetch(`https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks/${taskId}`, {
    headers: {
      Authorization: `Bearer ${env.ARK_API_KEY}`,
    },
  })

  const result = (await response.json()) as ArkVideoTaskResponse
  if (!response.ok) {
    throw new Error(result.error?.message || 'ARK video task query failed')
  }

  const assetUrl = result.output?.video_url || result.output?.url || result.content?.find((entry) => entry.type === 'video_url')?.video_url?.url
  return { status: result.status || result.state || 'processing', assetUrl }
}

async function generateSpeechAudio(env: Env, text: string): Promise<string> {
  if (!env.SPEECH_APP_ID || !env.SPEECH_ACCESS_TOKEN) {
    throw new Error('Speech credentials are not configured. Provide SPEECH_APP_ID and SPEECH_ACCESS_TOKEN.')
  }

  const reqId = crypto.randomUUID()
  const submitResponse = await fetch('https://openspeech.bytedance.com/api/v1/tts_async/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Resource-Id': 'volc.tts_async.default',
      Authorization: `Bearer; ${env.SPEECH_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      appid: env.SPEECH_APP_ID,
      reqid: reqId,
      text,
      format: 'mp3',
      voice_type: 'BV701_streaming',
      sample_rate: 24000,
    }),
  })

  const submitResult = (await submitResponse.json()) as TTSSubmitResponse
  if (!submitResponse.ok || !submitResult.task_id) {
    throw new Error(submitResult.message || submitResult.error || 'TTS submit failed')
  }

  for (let attempt = 0; attempt < 10; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2000))
    const queryResponse = await fetch(
      `https://openspeech.bytedance.com/api/v1/tts_async/query?appid=${encodeURIComponent(env.SPEECH_APP_ID)}&task_id=${encodeURIComponent(submitResult.task_id)}`,
      {
        headers: {
          'Resource-Id': 'volc.tts_async.default',
          Authorization: `Bearer; ${env.SPEECH_ACCESS_TOKEN}`,
        },
      },
    )
    const queryResult = (await queryResponse.json()) as TTSQueryResponse
    if (!queryResponse.ok) {
      throw new Error(queryResult.message || queryResult.error || 'TTS query failed')
    }
    if (queryResult.audio_url) {
      return queryResult.audio_url
    }
  }

  throw new Error('TTS generation timed out')
}

async function generateStoryboardScenes(env: Env, idea: string): Promise<Array<{ id: string; title: string; text: string }>> {
  if (!env.ARK_API_KEY) {
    throw new Error('ARK_API_KEY is not configured')
  }

  const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${env.ARK_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.ARK_TEXT_MODEL || 'doubao-1-5-pro-32k',
      messages: [
        {
          role: 'system',
          content: 'You are a storyboard writer. Return strict JSON only with this shape: {"scenes":[{"id":"scene-01","title":"SCENE 01: ...","text":"..."}]} and produce exactly 4 scenes.',
        },
        {
          role: 'user',
          content: `Create a 4-scene storyboard draft for this idea: ${idea}`,
        },
      ],
      max_tokens: 1200,
    }),
  })

  const result = (await response.json()) as ArkChatCompletionResponse
  if (!response.ok) {
    const message = result.error?.message || 'Storyboard generation failed'
    if (message.includes('InvalidEndpointOrModel.NotFound') || message.includes('does not exist or you do not have access')) {
      return buildFallbackStoryboardScenes(idea)
    }
    throw new Error(message)
  }

  const content = result.choices?.[0]?.message?.content?.trim()
  if (!content) {
    throw new Error('Storyboard generation returned empty content')
  }

  const parsed = JSON.parse(content) as { scenes?: Array<{ id?: string; title?: string; text?: string }> }
  if (!parsed.scenes?.length) {
    throw new Error('Storyboard generation returned invalid JSON scenes')
  }

  return parsed.scenes.slice(0, 4).map((scene, index) => ({
    id: scene.id || `scene-${String(index + 1).padStart(2, '0')}`,
    title: scene.title || `SCENE ${String(index + 1).padStart(2, '0')}`,
    text: scene.text || '',
  }))
}

function buildFallbackStoryboardScenes(idea: string) {
  return [
    { id: 'scene-01', title: 'SCENE 01: OPENING VISUAL', text: `Establish the world and primary atmosphere: ${idea}` },
    { id: 'scene-02', title: 'SCENE 02: CHARACTER FOCUS', text: 'Introduce the main subject, motivation, and emotional tone with tighter framing and motion cues.' },
    { id: 'scene-03', title: 'SCENE 03: CONFLICT OR DISCOVERY', text: 'Show the turning point, reveal, or obstacle that changes the direction of the short sequence.' },
    { id: 'scene-04', title: 'SCENE 04: PAYOFF', text: 'Resolve the moment with a strong cinematic ending frame that can transition into timeline assembly.' },
  ]
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders })
    }

    if (url.pathname === '/api/health') {
      return json({ ok: true, service: env.APP_NAME, environment: env.APP_ENV }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/bootstrap') {
      return json({
        ok: true,
        routes: ['/', '/login', '/dashboard', '/storyboard', '/assets', '/timeline', '/settings'],
        storage: ['D1', 'R2', 'Queues', 'Durable Objects', 'Workflows'],
      }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/projects' && request.method === 'GET') {
      return json({ ok: true, projects: await listProjects(env) }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/projects' && request.method === 'POST') {
      const payload = (await request.json().catch(() => ({}))) as CreateProjectPayload
      const title = payload.title?.trim() || `Project ${new Date().toISOString().slice(11, 19)}`
      return json({ ok: true, project: await createProjectRecord(env, title) }, { headers: corsHeaders })
    }

    const storyboardMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/storyboard$/)
    if (storyboardMatch && request.method === 'GET') {
      const projectId = decodeURIComponent(storyboardMatch[1])
      return json({ ok: true, storyboard: await readProjectStoryboard(env, projectId) }, { headers: corsHeaders })
    }

    if (storyboardMatch && request.method === 'POST') {
      const projectId = decodeURIComponent(storyboardMatch[1])
      const payload = (await request.json().catch(() => ({}))) as { scenes?: StoryboardRecord['scenes'] }
      if (!Array.isArray(payload.scenes) || payload.scenes.length === 0) {
        return json({ ok: false, error: 'Scenes are required' }, { status: 400, headers: corsHeaders })
      }
      const record = { projectId, scenes: payload.scenes, updatedAt: new Date().toISOString() } satisfies StoryboardRecord
      await writeProjectStoryboard(env, record)
      return json({ ok: true, storyboard: record }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/auth/session' && request.method === 'GET') {
      return json({ ok: true, session: null, mode: 'placeholder' }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/auth/register' && request.method === 'POST') {
      const payload = (await request.json().catch(() => ({}))) as AuthPayload
      if (!payload.email?.trim() || !payload.password?.trim()) {
        return json({ ok: false, error: '邮箱和密码不能为空' }, { status: 400, headers: corsHeaders })
      }

      const credential = await createCredential(env, payload.email.trim().toLowerCase(), payload.password.trim())
      return json({ ok: true, session: { email: credential.email, createdAt: credential.createdAt } }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/auth/login' && request.method === 'POST') {
      const payload = (await request.json().catch(() => ({}))) as AuthPayload
      if (!payload.email?.trim() || !payload.password?.trim()) {
        return json({ ok: false, error: '邮箱和密码不能为空' }, { status: 400, headers: corsHeaders })
      }

      const credential = await getCredentialByEmail(env, payload.email.trim().toLowerCase())
      if (!credential) {
        return json({ ok: false, error: '账号不存在' }, { status: 404, headers: corsHeaders })
      }

      const passwordHash = await hashPassword(payload.password.trim())
      if (passwordHash !== credential.passwordHash) {
        return json({ ok: false, error: '密码错误' }, { status: 401, headers: corsHeaders })
      }

      return json({
        ok: true,
        session: {
          email: credential.email,
          createdAt: credential.createdAt,
        },
      }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/auth/logout' && request.method === 'POST') {
      return json({ ok: true, mode: 'placeholder' }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/tts' && request.method === 'POST') {
      const payload = (await request.json().catch(() => ({}))) as { text?: string }
      if (!payload.text?.trim()) {
        return json({ ok: false, error: 'Text is required' }, { status: 400, headers: corsHeaders })
      }

      const audioUrl = await generateSpeechAudio(env, payload.text.trim())
      return json({ ok: true, audioUrl }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/storyboard/generate' && request.method === 'POST') {
      const payload = (await request.json().catch(() => ({}))) as { idea?: string }
      if (!payload.idea?.trim()) {
        return json({ ok: false, error: 'Idea is required' }, { status: 400, headers: corsHeaders })
      }

      const scenes = await generateStoryboardScenes(env, payload.idea.trim())
      return json({ ok: true, scenes }, { headers: corsHeaders })
    }

    if (url.pathname === '/api/generate' && request.method === 'POST') {
      const payload = (await request.json().catch(() => ({}))) as GeneratePayload

      if (!payload.prompt?.trim()) {
        return json({ ok: false, error: 'Prompt is required' }, { status: 400, headers: corsHeaders })
      }

      const mode = payload.mode ?? 'image'
      const referenceImages = payload.referenceImages?.filter(Boolean) ?? []
      if (mode === 'video') {
        const videoSourceImages = referenceImages.length > 0 ? referenceImages : payload.imageUrl?.trim() ? [payload.imageUrl.trim()] : []
        if (videoSourceImages.length === 0) {
          const generatedKeyframe = await generateArkImage(env, payload.prompt.trim())
          videoSourceImages.push(generatedKeyframe)
        }

        const videoTask = await createArkVideoTask(env, payload.prompt.trim(), videoSourceImages)
        const task = {
          id: videoTask.taskId,
          projectId: 'default-project',
          taskType: mode,
          status: videoTask.status,
          summary: videoTask.multiImageReduced
            ? `VIDEO task created with built-in audio using the primary reference image (additional references retained client-side)`
            : `VIDEO task created with built-in audio for current prompt`,
          createdAt: new Date().toISOString(),
        } satisfies ProjectTaskRecord

        await insertProjectTask(env, task, payload.prompt.trim())

        return json({
          ok: true,
          task: {
            id: task.id,
            mode,
            prompt: payload.prompt.trim(),
            status: task.status,
            assetName: `video_task_${Date.now()}`,
            assetUrl: videoSourceImages[0],
            summary: task.summary,
            externalTaskId: videoTask.taskId,
          },
        }, { headers: corsHeaders })
      }

      if (mode === 'edit') {
        const editSourceImages = referenceImages.length > 0 ? referenceImages : payload.imageUrl?.trim() ? [payload.imageUrl.trim()] : []
        if (editSourceImages.length === 0) {
          return json({ ok: false, error: 'Edit mode requires at least one source image URL.' }, { status: 400, headers: corsHeaders })
        }

        const editedImageUrl = await generateArkImage(env, payload.prompt.trim(), editSourceImages.length === 1 ? editSourceImages[0] : editSourceImages)
        const task = {
          id: crypto.randomUUID(),
          projectId: 'default-project',
          taskType: mode,
          status: 'completed',
          summary: `${mode.toUpperCase()} image variation generated from current prompt`,
          createdAt: new Date().toISOString(),
        } satisfies ProjectTaskRecord

        await insertProjectTask(env, task, payload.prompt.trim())

        return json({
          ok: true,
          task: {
            id: task.id,
            mode,
            prompt: payload.prompt.trim(),
            status: task.status,
            assetName: `edited_image_${Date.now()}`,
            assetUrl: editedImageUrl,
            summary: task.summary,
          },
        }, { headers: corsHeaders })
      }

      const generatedImageUrl = await generateArkImage(env, payload.prompt.trim(), referenceImages.length > 0 ? referenceImages : undefined)
      const task = {
        id: crypto.randomUUID(),
        projectId: 'default-project',
        taskType: mode,
        status: 'completed',
        summary: `${mode.toUpperCase()} placeholder generated from current prompt`,
        createdAt: new Date().toISOString(),
      } satisfies ProjectTaskRecord

      await insertProjectTask(env, task, payload.prompt.trim())

      return json({
        ok: true,
        task: {
          id: task.id,
          mode,
          prompt: payload.prompt.trim(),
          status: task.status,
          assetName: `placeholder_${mode}_${Date.now()}`,
          assetUrl: generatedImageUrl,
          summary: task.summary,
        },
      }, { headers: corsHeaders })
    }

    const videoStatusMatch = url.pathname.match(/^\/api\/generate\/status\/([^/]+)$/)
    if (videoStatusMatch && request.method === 'GET') {
      const taskId = decodeURIComponent(videoStatusMatch[1])
      const result = await queryArkVideoTask(env, taskId)
      return json({ ok: true, task: { id: taskId, ...result } }, { headers: corsHeaders })
    }

    const projectTaskMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/tasks$/)
    if (projectTaskMatch && request.method === 'GET') {
      const projectId = decodeURIComponent(projectTaskMatch[1])
      return json({ ok: true, tasks: await listProjectTasks(env, projectId) }, { headers: corsHeaders })
    }

    const assembleMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/assemble$/)
    if (assembleMatch && request.method === 'POST') {
      const projectId = decodeURIComponent(assembleMatch[1])
      const existingAssets = await listProjectAssets(env, projectId)
      const sourceVideoAsset = existingAssets.find((asset) => asset.type === 'video' && !asset.title?.startsWith('final_film_'))
      const clipSummary = existingAssets
        .filter((asset) => asset.type === 'video' && !asset.title?.startsWith('final_film_'))
        .slice(0, 3)
        .map((asset) => asset.meta || asset.title)
        .join(' ｜ ')
      const concatList = existingAssets
        .filter((asset) => asset.type === 'video' && !asset.title?.startsWith('final_film_'))
        .slice(0, 4)
        .map((asset) => `file '${asset.title}.mov'`)
        .join('\n')
      const manifestPayload = {
        projectId,
        sourceVideoAsset: sourceVideoAsset?.title ?? null,
        clipSummary: clipSummary || null,
        exportedAt: new Date().toISOString(),
        format: 'MOV',
        duration: '05:12',
      }
      const renderCommand = concatList
        ? `ffmpeg -f concat -safe 0 -i final_film_concat.txt -c copy "final_film_${Date.now()}.mov"`
        : `ffmpeg -i "${sourceVideoAsset?.title || 'source-video.mp4'}" -c copy "final_film_${Date.now()}.mov"`
      const renderScriptUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(`#!/usr/bin/env bash
set -e

cat > final_film_concat.txt <<'EOF'
${concatList || `file '${sourceVideoAsset?.title || 'source-video.mp4'}'`}
EOF

${renderCommand}
`)}`
      const task = {
        id: crypto.randomUUID(),
        projectId,
        taskType: 'video',
        status: 'assembling',
        summary: 'Timeline assembly task created and ready for export handoff',
        createdAt: new Date().toISOString(),
      } satisfies ProjectTaskRecord

      await insertProjectTask(env, task, 'timeline assembly')

      const finalAsset = {
        id: crypto.randomUUID(),
        title: `final_film_${Date.now()}`,
        type: 'video',
        url: sourceVideoAsset?.url || `https://picsum.photos/seed/final-film-${Date.now()}/1280/720`,
        meta: sourceVideoAsset
          ? `最终成片导出 · MOV · 05:12 · 来源：${sourceVideoAsset.title}`
          : '最终成片导出 · MOV · 05:12 · 来源：时间线组装',
        createdAt: new Date().toISOString(),
        status: 'ready-to-export',
        source: 'real',
        hasAudio: true,
        duration: '05:12',
        format: 'MOV',
        clipCount: 4,
        exportProfile: sourceVideoAsset ? `Source Asset: ${sourceVideoAsset.title}` : 'Timeline Assembly Handoff',
        clipSummary: clipSummary || '暂无场景摘要',
        manifestUrl: `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(manifestPayload, null, 2))}`,
        renderCommand,
        renderScriptUrl,
        concatListUrl: `data:text/plain;charset=utf-8,${encodeURIComponent(concatList || `file '${sourceVideoAsset?.title || 'source-video.mp4'}'`)}`,
      } satisfies ProjectAssetPayload

      const assets = await upsertProjectAsset(env, projectId, finalAsset)

      return json({ ok: true, task, asset: finalAsset, assets }, { headers: corsHeaders })
    }

    const projectAssetMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/assets$/)
    if (projectAssetMatch && request.method === 'GET') {
      const projectId = decodeURIComponent(projectAssetMatch[1])
      return json({ ok: true, assets: await listProjectAssets(env, projectId) }, { headers: corsHeaders })
    }

    if (projectAssetMatch && request.method === 'POST') {
      const projectId = decodeURIComponent(projectAssetMatch[1])
      const payload = (await request.json().catch(() => ({}))) as ProjectAssetPayload

      if (!payload.id || !payload.title || !payload.type || !payload.url) {
        return json({ ok: false, error: 'Asset payload is incomplete' }, { status: 400, headers: corsHeaders })
      }

      const next = await upsertProjectAsset(env, projectId, payload)

      return json({ ok: true, projectId, asset: payload, assets: next }, { headers: corsHeaders })
    }

    return json({ ok: false, error: 'Not found' }, { status: 404, headers: corsHeaders })
  },

  async queue(): Promise<void> {
    // bootstrap placeholder for future async generation jobs
  },
}
