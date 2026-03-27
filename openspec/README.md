# OpenSpec for video-creative

本目录用于管理本项目的规格、变更提案、设计说明与实现任务。

## 目录说明

- `specs/`：当前系统的基线规格（source of truth）
- `changes/`：正在进行或待实现的变更
- `config.yaml`：本项目的 OpenSpec 约定配置

## 当前约定

- 先写规格，再开始实现
- 每个较大的功能以一个 change 管理
- UI 开发必须对齐 `proto/` 中的原型与 `proto/stitch/aetheric_graphite/DESIGN.md`
- 后端默认基于 Cloudflare 全家桶
- 多模态生成默认接入火山引擎/字节模型

## 首批 change

- `bootstrap-cloudflare-ai-studio`
- `implement-landing-and-auth`
- `implement-studio-chat-generation`
- `implement-storyboard-and-timeline`
