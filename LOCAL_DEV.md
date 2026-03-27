# 本地开发

## 推荐本地联调栈

- Frontend: `http://127.0.0.1:4184`
- Local API (SQLite + ffmpeg): `http://127.0.0.1:8792`

## 启动命令

```bash
npm run dev:local-api
npm run dev:web-local
```

也可以先打印标准启动说明：

```bash
npm run dev:stack:hint
```

## 检查命令

```bash
npm run check:local-api
npm run check -w apps/web
```

## 说明

- 前端 `.env.local` 应指向 `http://127.0.0.1:8792`
- 本地 API 的 SQLite 数据保存在 `apps/local-api/.data/`
- ffmpeg 输出文件写入 `apps/local-api/.data/renders/`
