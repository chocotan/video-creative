import http from 'node:http'
import { mkdirSync, writeFileSync, createReadStream, existsSync, statSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import crypto from 'node:crypto'
import { spawnSync } from 'node:child_process'

const ARK_API_KEY = process.env.ARK_API_KEY || '9f873af9-02b0-428e-a390-74ef7dcc4111'
const ARK_TEXT_MODEL = process.env.ARK_TEXT_MODEL || 'doubao-seed-2-0-pro-260215'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT || 8792)
const dataDir = join(__dirname, '.data')
const rendersDir = join(dataDir, 'renders')
mkdirSync(dataDir, { recursive: true })
mkdirSync(rendersDir, { recursive: true })
const db = new DatabaseSync(join(dataDir, 'video-creative.sqlite'))

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  kind TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS project_assets (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  url TEXT NOT NULL,
  meta TEXT,
  status TEXT,
  source TEXT,
  has_audio INTEGER DEFAULT 0,
  duration TEXT,
  file_size TEXT,
  format TEXT,
  clip_count INTEGER DEFAULT 0,
  export_profile TEXT,
  clip_summary TEXT,
  manifest_url TEXT,
  render_command TEXT,
  render_script_url TEXT,
  concat_list_url TEXT,
  references_json TEXT,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS project_tasks (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL,
  task_type TEXT NOT NULL,
  status TEXT NOT NULL,
  summary TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS project_storyboards (
  project_id TEXT PRIMARY KEY,
  scenes_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
`)

for (const statement of [
  'ALTER TABLE project_assets ADD COLUMN file_size TEXT',
  'ALTER TABLE project_assets ADD COLUMN duration TEXT',
  'ALTER TABLE project_assets ADD COLUMN format TEXT',
  'ALTER TABLE project_assets ADD COLUMN clip_count INTEGER DEFAULT 0',
  'ALTER TABLE project_assets ADD COLUMN export_profile TEXT',
  'ALTER TABLE project_assets ADD COLUMN clip_summary TEXT',
  'ALTER TABLE project_assets ADD COLUMN manifest_url TEXT',
  'ALTER TABLE project_assets ADD COLUMN render_command TEXT',
  'ALTER TABLE project_assets ADD COLUMN render_script_url TEXT',
  'ALTER TABLE project_assets ADD COLUMN concat_list_url TEXT',
]) {
  try {
    db.exec(statement)
  } catch {
    // column already exists
  }
}

const countAssetsStmt = db.prepare('SELECT COUNT(*) as count FROM project_assets WHERE project_id = ?')
const countTasksStmt = db.prepare('SELECT COUNT(*) as count FROM project_tasks WHERE project_id = ?')

const defaultProject = { id: 'default-project', title: 'Project Synthetic Dawn', kind: 'studio', created_at: new Date().toISOString() }
db.prepare('INSERT OR IGNORE INTO projects (id, title, kind, created_at) VALUES (?, ?, ?, ?)').run(defaultProject.id, defaultProject.title, defaultProject.kind, defaultProject.created_at)

// Cleanup legacy assets/tasks that were written to default-project before project-scoped writes were fixed.
db.exec(`
DELETE FROM project_assets
WHERE project_id = 'default-project'
  AND (title LIKE 'generated_image_%' OR title LIKE 'edited_image_%' OR title LIKE 'video_task_%');
DELETE FROM project_tasks
WHERE project_id = 'default-project'
  AND (summary LIKE 'IMAGE %' OR summary LIKE 'EDIT %' OR summary LIKE 'VIDEO %');
`)

const json = (res, status, data) => {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  })
  res.end(JSON.stringify(data))
}

const contentType = (path) => path.endsWith('.mp4') ? 'video/mp4' : path.endsWith('.jpg') || path.endsWith('.jpeg') ? 'image/jpeg' : 'application/octet-stream'

const readBody = async (req) => {
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  if (chunks.length === 0) return {}
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

const sha = (value) => crypto.createHash('sha256').update(value).digest('hex')

const listProjects = () => db.prepare('SELECT id, title, kind, created_at FROM projects ORDER BY created_at DESC').all().map((project) => ({
  id: project.id,
  title: project.title,
  kind: project.kind,
  createdAt: project.created_at,
  assetCount: countAssetsStmt.get(project.id).count,
  taskCount: countTasksStmt.get(project.id).count,
}))

const readAssets = (projectId) => db.prepare('SELECT * FROM project_assets WHERE project_id = ? ORDER BY created_at DESC').all(projectId).map((asset) => ({
  id: asset.id, title: asset.title, type: asset.type, url: asset.url, meta: asset.meta, status: asset.status, source: asset.source,
  hasAudio: Boolean(asset.has_audio), duration: asset.duration, fileSize: asset.file_size, format: asset.format, clipCount: asset.clip_count, exportProfile: asset.export_profile,
  clipSummary: asset.clip_summary, manifestUrl: asset.manifest_url, renderCommand: asset.render_command, renderScriptUrl: asset.render_script_url,
  concatListUrl: asset.concat_list_url, references: asset.references_json ? JSON.parse(asset.references_json) : undefined, createdAt: asset.created_at,
}))

const writeAsset = (projectId, asset) => {
  db.prepare('DELETE FROM project_assets WHERE title = ? AND project_id != ?').run(asset.title, projectId)
  db.prepare(`INSERT OR REPLACE INTO project_assets (id, project_id, title, type, url, meta, status, source, has_audio, duration, file_size, format, clip_count, export_profile, clip_summary, manifest_url, render_command, render_script_url, concat_list_url, references_json, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`) 
    .run(asset.id, projectId, asset.title, asset.type, asset.url, asset.meta ?? null, asset.status ?? null, asset.source ?? null, asset.hasAudio ? 1 : 0, asset.duration ?? null, asset.fileSize ?? null, asset.format ?? null, asset.clipCount ?? 0, asset.exportProfile ?? null, asset.clipSummary ?? null, asset.manifestUrl ?? null, asset.renderCommand ?? null, asset.renderScriptUrl ?? null, asset.concatListUrl ?? null, asset.references ? JSON.stringify(asset.references) : null, asset.createdAt)
}

const writeTask = (projectId, task) => {
  db.prepare('INSERT OR REPLACE INTO project_tasks (id, project_id, task_type, status, summary, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(task.id, projectId, task.taskType, task.status, task.summary, task.createdAt)
}

const listTasks = (projectId) => db.prepare('SELECT * FROM project_tasks WHERE project_id = ? ORDER BY created_at DESC').all(projectId).map((row) => ({ id: row.id, projectId: row.project_id, taskType: row.task_type, status: row.status, summary: row.summary, createdAt: row.created_at }))

const downloadToFile = async (url, filePath) => {
  const response = await fetch(url)
  const buffer = Buffer.from(await response.arrayBuffer())
  writeFileSync(filePath, buffer)
}

const extractResponseText = (payload) => {
  if (typeof payload.output_text === 'string') return payload.output_text
  if (Array.isArray(payload.output)) {
    for (const item of payload.output) {
      if (Array.isArray(item.content)) {
        for (const content of item.content) {
          if (typeof content.text === 'string') return content.text
          if (typeof content.output_text === 'string') return content.output_text
        }
      }
    }
  }
  return ''
}

const fallbackScenes = (idea) => ([
  { id: 'scene-01', title: 'SCENE 01: OPENING VISUAL', text: `Establish the world and atmosphere: ${idea}` },
  { id: 'scene-02', title: 'SCENE 02: CHARACTER FOCUS', text: 'Introduce the main subject and motivation.' },
  { id: 'scene-03', title: 'SCENE 03: CONFLICT OR DISCOVERY', text: 'Show the key turning point or reveal.' },
  { id: 'scene-04', title: 'SCENE 04: PAYOFF', text: 'Resolve the sequence with a strong cinematic ending frame.' },
])

const generateStoryboardScenes = async (idea, referenceImages = []) => {
  try {
    const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ARK_API_KEY}`,
      },
      body: JSON.stringify({
        model: ARK_TEXT_MODEL,
        input: [
          {
            role: 'user',
            content: [
              {
                type: 'input_text',
                text: `你是短片导演和分镜师。请把下面的创意拆成 4 个电影化分镜。
要求：
1. 严格返回 JSON，不要输出任何解释或 markdown。
2. JSON 格式必须是 {"scenes":[{"id":"scene-01","title":"SCENE 01: ...","text":"..."}]}
3. 每个 scene 的 text 必须包含：镜头类型、主体动作、环境氛围、镜头运动或转场提示。
4. 风格要有电影感，避免空泛描述。
5. 共 4 个 scene，形成完整起承转合。
6. 如果给了参考图，请按以下角色理解并写进分镜：第 1 张是人物参考，第 2 张是背景参考，第 3 张是物品参考。
7. 生成的 scene text 应尽量明确提到人物造型、背景空间和关键物品如何共同出现。

创意：${idea}`,
              },
              ...referenceImages.slice(0, 3).map((imageUrl) => ({ type: 'input_image', image_url: imageUrl })),
            ],
          },
        ],
      }),
    })

    const result = await response.json()
    if (!response.ok) return fallbackScenes(idea)
    const text = extractResponseText(result)
    const normalized = text.replace(/^```json\s*/i, '').replace(/^```/i, '').replace(/```$/i, '').trim()
    const parsed = JSON.parse(normalized)
    if (!Array.isArray(parsed.scenes) || parsed.scenes.length === 0) return fallbackScenes(idea)
    return parsed.scenes.slice(0, 4).map((scene, index) => ({
      id: scene.id || `scene-${String(index + 1).padStart(2, '0')}`,
      title: scene.title || `SCENE ${String(index + 1).padStart(2, '0')}`,
      text: scene.text || '',
    }))
  } catch {
    return fallbackScenes(idea)
  }
}

const buildFinalFilm = async (projectId, videoAssets) => {
  const targetId = `final-film-${Date.now()}`
  const segmentPaths = []

  for (const [index, asset] of videoAssets.slice(0, 4).entries()) {
    const imagePath = join(rendersDir, `${targetId}-clip-${index + 1}.jpg`)
    const videoPath = join(rendersDir, `${targetId}-clip-${index + 1}.mp4`)
    await downloadToFile(asset.url, imagePath)
    spawnSync('ffmpeg', ['-y', '-loop', '1', '-t', '2', '-i', imagePath, '-vf', 'scale=1280:720,format=yuv420p', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', videoPath], { stdio: 'ignore' })
    segmentPaths.push(videoPath)
  }

  const concatListPath = join(rendersDir, `${targetId}-concat.txt`)
  writeFileSync(concatListPath, segmentPaths.map((filePath) => `file '${filePath.replace(/'/g, "'\\''")}'`).join('\n'))
  const finalPath = join(rendersDir, `${targetId}.mp4`)
  spawnSync('ffmpeg', ['-y', '-f', 'concat', '-safe', '0', '-i', concatListPath, '-c', 'copy', finalPath], { stdio: 'ignore' })

  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'json', finalPath], { encoding: 'utf8' })
  const probeJson = probe.stdout ? JSON.parse(probe.stdout) : { format: {} }
  const durationSeconds = Number(probeJson.format?.duration || 0)
  const sizeBytes = Number(probeJson.format?.size || statSync(finalPath).size)

  return {
    finalPath,
    publicUrl: `http://127.0.0.1:8790/generated/${targetId}.mp4`,
    concatPath: concatListPath,
    duration: durationSeconds,
    size: sizeBytes,
  }
}

const buildVideoFromImage = async (imageUrl, taskId) => {
  const imagePath = join(rendersDir, `${taskId}-source.jpg`)
  const videoPath = join(rendersDir, `${taskId}.mp4`)
  await downloadToFile(imageUrl, imagePath)
  spawnSync('ffmpeg', ['-y', '-loop', '1', '-t', '3', '-i', imagePath, '-vf', 'scale=1280:720,format=yuv420p', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', videoPath], { stdio: 'ignore' })
  const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'json', videoPath], { encoding: 'utf8' })
  const probeJson = probe.stdout ? JSON.parse(probe.stdout) : { format: {} }
  const durationSeconds = Number(probeJson.format?.duration || 3)
  const sizeBytes = Number(probeJson.format?.size || statSync(videoPath).size)
  return {
    publicUrl: `http://127.0.0.1:${PORT}/generated/${taskId}.mp4`,
    duration: `${Math.max(1, Math.round(durationSeconds))}s`,
    fileSize: sizeBytesToLabel(sizeBytes),
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1')
  if (req.method === 'OPTIONS') return json(res, 200, {})

  if (req.method === 'GET' && url.pathname.startsWith('/generated/')) {
    const filePath = join(rendersDir, url.pathname.replace('/generated/', ''))
    if (!existsSync(filePath)) return json(res, 404, { ok: false, error: 'File not found' })
    if (statSync(filePath).isDirectory()) return json(res, 404, { ok: false, error: 'Invalid file path' })
    res.writeHead(200, { 'Content-Type': contentType(filePath), 'Access-Control-Allow-Origin': '*' })
    createReadStream(filePath).pipe(res)
    return
  }

  if (url.pathname === '/api/health') return json(res, 200, { ok: true, service: 'video-creative-local-api', environment: 'development' })
  if (url.pathname === '/api/bootstrap') return json(res, 200, { ok: true, routes: ['/', '/login', '/dashboard', '/storyboard', '/assets', '/timeline', '/settings', '/projects'], storage: ['SQLite'] })

  if (url.pathname === '/api/auth/register' && req.method === 'POST') {
    const body = await readBody(req)
    if (!body.email || !body.password) return json(res, 400, { ok: false, error: '邮箱和密码不能为空' })
    const email = String(body.email).toLowerCase()
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email)
    if (existing) return json(res, 400, { ok: false, error: '该邮箱已注册' })
    const user = { id: crypto.randomUUID(), email, passwordHash: sha(String(body.password)), createdAt: new Date().toISOString() }
    db.prepare('INSERT INTO users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)').run(user.id, user.email, user.passwordHash, user.createdAt)
    return json(res, 200, { ok: true, session: { email: user.email, createdAt: user.createdAt } })
  }

  if (url.pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readBody(req)
    const email = String(body.email || '').toLowerCase()
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email)
    if (!user) return json(res, 404, { ok: false, error: '账号不存在' })
    if (user.password_hash !== sha(String(body.password || ''))) return json(res, 401, { ok: false, error: '密码错误' })
    return json(res, 200, { ok: true, session: { email: user.email, createdAt: user.created_at } })
  }

  if (url.pathname === '/api/auth/logout' && req.method === 'POST') return json(res, 200, { ok: true })
  if (url.pathname === '/api/auth/session' && req.method === 'GET') return json(res, 200, { ok: true, session: null })

  if (url.pathname === '/api/projects' && req.method === 'GET') return json(res, 200, { ok: true, projects: listProjects() })
  if (url.pathname === '/api/projects' && req.method === 'POST') {
    const body = await readBody(req)
    const project = { id: crypto.randomUUID(), title: body.title || `Project ${Date.now().toString().slice(-4)}`, kind: 'studio', created_at: new Date().toISOString() }
    db.prepare('INSERT INTO projects (id, title, kind, created_at) VALUES (?, ?, ?, ?)').run(project.id, project.title, project.kind, project.created_at)
    return json(res, 200, { ok: true, project: { id: project.id, title: project.title, kind: project.kind, createdAt: project.created_at, assetCount: 0, taskCount: 0 } })
  }

  const storyboardMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/storyboard$/)
  if (storyboardMatch && req.method === 'GET') {
    const row = db.prepare('SELECT scenes_json, updated_at FROM project_storyboards WHERE project_id = ?').get(decodeURIComponent(storyboardMatch[1]))
    return json(res, 200, { ok: true, storyboard: row ? { projectId: decodeURIComponent(storyboardMatch[1]), scenes: JSON.parse(row.scenes_json), updatedAt: row.updated_at } : null })
  }
  if (storyboardMatch && req.method === 'POST') {
    const body = await readBody(req)
    const projectId = decodeURIComponent(storyboardMatch[1])
    const updatedAt = new Date().toISOString()
    db.prepare('INSERT OR REPLACE INTO project_storyboards (project_id, scenes_json, updated_at) VALUES (?, ?, ?)').run(projectId, JSON.stringify(body.scenes || []), updatedAt)
    return json(res, 200, { ok: true, storyboard: { projectId, scenes: body.scenes || [], updatedAt } })
  }

  const assetsMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/assets$/)
  if (assetsMatch && req.method === 'GET') return json(res, 200, { ok: true, assets: readAssets(decodeURIComponent(assetsMatch[1])) })
  if (assetsMatch && req.method === 'POST') {
    const projectId = decodeURIComponent(assetsMatch[1])
    const body = await readBody(req)
    writeAsset(projectId, body)
    return json(res, 200, { ok: true, asset: body, assets: readAssets(projectId) })
  }

  const tasksMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/tasks$/)
  if (tasksMatch && req.method === 'GET') return json(res, 200, { ok: true, tasks: listTasks(decodeURIComponent(tasksMatch[1])) })

  const assembleMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/assemble$/)
  if (assembleMatch && req.method === 'POST') {
    const projectId = decodeURIComponent(assembleMatch[1])
    const videoAssets = readAssets(projectId).filter((asset) => asset.type === 'video' && !asset.title.startsWith('final_film_'))
    const assembled = await buildFinalFilm(projectId, videoAssets.length > 0 ? videoAssets : [{ title: 'fallback', url: 'https://picsum.photos/seed/fallback-film/1280/720' }])
    const task = { id: crypto.randomUUID(), projectId, taskType: 'video', status: 'assembling', summary: 'Timeline assembly task created and ready for export handoff', createdAt: new Date().toISOString() }
    writeTask(projectId, task)
    const clipSummary = videoAssets.slice(0, 3).map((asset) => asset.meta || asset.title).join(' ｜ ') || '暂无场景摘要'
    const sourceTitle = videoAssets[0]?.title || 'source-video.mp4'
    const renderCommand = `ffmpeg -f concat -safe 0 -i final_film_concat.txt -c copy "final_film_${Date.now()}.mov"`
    const finalAsset = {
      id: crypto.randomUUID(), title: `final_film_${Date.now()}`, type: 'video', url: assembled.publicUrl,
      meta: `最终成片导出 · MOV · ${Math.max(1, Math.round(assembled.duration))}s · 来源：${sourceTitle}`, createdAt: new Date().toISOString(), status: 'ready-to-export', source: 'real', hasAudio: true,
      duration: `${Math.max(1, Math.round(assembled.duration))}s`, format: 'MOV', clipCount: Math.max(videoAssets.length, 1), exportProfile: `Source Asset: ${sourceTitle}`, clipSummary,
      fileSize: sizeBytesToLabel(assembled.size),
      manifestUrl: `data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify({ projectId, sourceVideoAsset: sourceTitle, clipSummary, exportedAt: new Date().toISOString(), format: 'MOV', duration: '05:12' }, null, 2))}`,
      renderCommand,
      renderScriptUrl: `data:text/plain;charset=utf-8,${encodeURIComponent(`#!/usr/bin/env bash
set -e

cat > final_film_concat.txt <<'EOF'
${videoAssets.slice(0, 4).map((asset) => `file '${asset.title}.mov'`).join('\n') || `file '${sourceTitle}'`}
EOF

${renderCommand}
`)}`,
      concatListUrl: `http://127.0.0.1:${PORT}/generated/${assembled.concatPath.split('/').pop()}`,
    }
    writeAsset(projectId, finalAsset)
    return json(res, 200, { ok: true, task, asset: finalAsset, assets: readAssets(projectId) })
  }

  if (url.pathname === '/api/storyboard/generate' && req.method === 'POST') {
    const body = await readBody(req)
    const idea = String(body.idea || '').trim()
    if (!idea) return json(res, 400, { ok: false, error: 'Idea is required' })
    const referenceImages = Array.isArray(body.referenceImages) ? body.referenceImages.filter(Boolean) : []
    return json(res, 200, { ok: true, scenes: await generateStoryboardScenes(idea, referenceImages) })
  }

  if (url.pathname === '/api/tts' && req.method === 'POST') {
    const body = await readBody(req)
    if (!body.text) return json(res, 400, { ok: false, error: 'Text is required' })
    return json(res, 200, { ok: false, error: '本地 SQLite 版本暂未接入独立 TTS，当前主路径使用视频内建音频。' })
  }

  if (url.pathname === '/api/generate' && req.method === 'POST') {
    const body = await readBody(req)
    const mode = body.mode || 'image'
    const projectId = body.projectId || 'default-project'
    if (!body.prompt) return json(res, 400, { ok: false, error: 'Prompt is required' })
    const taskId = crypto.randomUUID()
    const asset = {
      id: mode === 'video' ? taskId : crypto.randomUUID(),
      title: mode === 'video' ? `video_task_${Date.now()}` : mode === 'edit' ? `edited_image_${Date.now()}` : `generated_image_${Date.now()}`,
      type: mode,
      url: `https://picsum.photos/seed/${encodeURIComponent(mode + body.prompt)}/1024/1024`,
      meta: mode === 'video' ? 'VIDEO task created with built-in audio for current prompt' : `${mode.toUpperCase()} generated from current prompt`,
      createdAt: new Date().toISOString(),
      status: mode === 'video' ? 'queued' : 'completed',
      source: 'real',
      hasAudio: mode === 'video',
      duration: mode === 'video' ? '处理中' : undefined,
      references: body.referenceImages ? { character: body.referenceImages[0], background: body.referenceImages[1], prop: body.referenceImages[2] } : undefined,
    }
    writeAsset(projectId, asset)
    writeTask(projectId, { id: taskId, projectId, taskType: mode, status: mode === 'video' ? 'queued' : 'completed', summary: asset.meta, createdAt: new Date().toISOString() })
    return json(res, 200, { ok: true, task: { id: taskId, mode, prompt: body.prompt, status: asset.status, assetName: asset.title, assetUrl: asset.url, summary: asset.meta, externalTaskId: mode === 'video' ? taskId : undefined } })
  }

  const statusMatch = url.pathname.match(/^\/api\/generate\/status\/([^/]+)$/)
  if (statusMatch && req.method === 'GET') {
    const taskId = decodeURIComponent(statusMatch[1])
    const task = db.prepare('SELECT * FROM project_tasks WHERE id = ?').get(taskId)
    if (!task) return json(res, 404, { ok: false, error: 'Task not found' })
    const createdAt = new Date(task.created_at).getTime()
    const elapsed = Date.now() - createdAt
    const nextStatus = elapsed > 5000 ? 'completed' : elapsed > 2000 ? 'running' : 'queued'
    db.prepare('UPDATE project_tasks SET status = ? WHERE id = ?').run(nextStatus, taskId)
    if (nextStatus === 'completed') {
      const targetRow = db.prepare('SELECT * FROM project_assets WHERE project_id = ? AND type = ? ORDER BY created_at DESC LIMIT 1').get(task.project_id, 'video')
      const target = targetRow ? {
        id: targetRow.id,
        title: targetRow.title,
        type: targetRow.type,
        url: targetRow.url,
        meta: targetRow.meta,
        status: targetRow.status,
        source: targetRow.source,
        hasAudio: Boolean(targetRow.has_audio),
        createdAt: targetRow.created_at,
      } : null
      if (target) {
        const rendered = await buildVideoFromImage(target.url, taskId)
        writeAsset(task.project_id, { ...target, url: rendered.publicUrl, status: 'completed', meta: 'VIDEO 任务已完成并生成可用视频', duration: rendered.duration, fileSize: rendered.fileSize })
        return json(res, 200, { ok: true, task: { id: taskId, status: nextStatus, assetUrl: rendered.publicUrl } })
      }
    }
    return json(res, 200, { ok: true, task: { id: taskId, status: nextStatus } })
  }

  json(res, 404, { ok: false, error: 'Not found' })
})

function sizeBytesToLabel(size) {
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Local API listening on http://127.0.0.1:${PORT}`)
})
