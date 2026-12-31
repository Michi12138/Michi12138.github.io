# PROJECT_MEMORY.md — Michi 的个人网站

最后核对：2026-12-31（Asia/Shanghai）
本次整理基于基线提交：`e9e3ba9`；本轮第一次整理提交为 `60da115`，其后的小修正见 `git log`。

状态用语：**用户已确认**（用户明确说过或实际执行）、**AI 建议（未确认）**、**已制作·待验收**、**待确认**、**已失效**、**已验证的事实**（有命令/API 证据的事实，不等于用户决定）。

> 本文件按用户 2026-12-31 的新要求整理，取代旧文件名 `project_memory.md` 和旧版结构。旧路径、旧版「当前状态」及相关表述**已失效**，一律以本文件为准；旧内容仍可从 git 历史查看。

## 当前快照

- **项目**：Michi 的个人网站，使用 GitHub Pages 发布。
- **当前阶段**：GitHub 连接与发布链路已打通；线上只有临时占位页。真实内容、视觉设计、交互开发均未开始。
- **线上**：<https://michi12138.github.io/> 可访问。
- **仓库**：<https://github.com/Michi12138/Michi12138.github.io>，Public，分支 `main`。
- **本地目录**：`/Users/michi/Downloads/个人网站`。
- **当前产品文件**：只有 `index.html`（88 行，临时占位页）和 `README.md`；页面代码提交为 `6bc4844`。
- **页面状态**：已上线，**已制作·待验收**。用户尚未明确评价或确认占位页的文案与视觉。
- **已存参考（gitignore，未使用）**：
  - `references/InlineHoverReveals/`：16 种内嵌悬停显现（3.1 MB）。
  - `references/DepthScrollEffects/`：12 种空间深度滚动（6.5 MB）。
  - `references/threejs-docs-llms.txt`：three.js 官方 LLM 指南。
- **已安装 skills**：`~/.dsh/skills/` 下共 20 个相关 skill（8 个 GSAP + `lenis` + `webgpu-threejs-tsl` + 10 个 three.js 主题）。
- **当前未定**：真实内容、视觉方向、先做内嵌悬停还是空间深度滚动、做哪一种具体效果。
- **本轮范围（用户已确认）**：只整理 `AGENTS.md` 和 `PROJECT_MEMORY.md`；**不修改产品代码、素材或部署配置**。

### 最近一次核对（2026-12-31，整理前）

| 核对项 | 结果 | 来源 |
| --- | --- | --- |
| 本地 Git | 分支 `main` 跟踪 `origin/main`，整理前 `git status` 干净；HEAD = `e9e3ba9` | `git status` / `git log` |
| GitHub 远端 | `commits/main` 为 `e9e3ba9`，与本地一致 | GitHub API |
| GitHub Pages | `status: built`；`build_type: legacy`；来源 `main` / `/`；最近构建提交 `e9e3ba9` | 已授权的 `gh api` |
| 线上页面 | HTTP 200，2262 bytes，`<title>Michi · 个人网站</title>`，正文含占位文案「你好，我是 Michi」 | `curl` 实测 |
| 参考目录 | 两个参考仓库都在本地；`git check-ignore` 命中 `.gitignore:2`，`git ls-files references` 为 0 | 本地命令 |
| skills | `~/.dsh/skills/` 下 20 个相关目录存在；安装后已在 DSH 可用技能目录中看到 | 文件系统 / 会话技能目录 |
| GitHub 登录 | `gh auth status` 显示 `Michi12138`，凭据在 keyring，scopes: gist、read:org、repo、workflow | 已授权的 `gh` 查询 |

## 已确认决定及原因

| 编号 | 用户已确认的结论 | 原因 / 依据 | 来源 | 状态 |
| --- | --- | --- | --- | --- |
| D1 | 先接通 GitHub，开始做个人网站 | 用户最初请求「怎么连接上我的github，我要开始做个人网站」 | 用户消息，2026-12-31 | 用户已确认 |
| D2 | GitHub 账号 `Michi12138` 已授权连接；用 `gh`（macOS keyring 存凭据）+ HTTPS 进行 Git 推送；本仓库提交身份为 `Michi12138 <374169052+Michi12138@users.noreply.github.com>` | 用户完成设备授权并回复「ok了」；随后 `gh auth status` 与 push 成功 | 用户回复 + 命令验证，2026-12-31 | 已验证 |
| D3 | 网站仓库用 `Michi12138/Michi12138.github.io`（Public，`main`），由 GitHub Pages 发布 `main` 根目录 | `<username>.github.io` 是 AI 提议；用户随后实际创建了这个仓库（新建仓库页截图 + GitHub API 可见）；Pages 已上线 | 用户截图 + GitHub API，2026-12-31 | 用户执行并已验证 |
| D4 | 建立两份跨对话记忆文件：短入口 `AGENTS.md` + `PROJECT_MEMORY.md`；每完成「一部分」建设就记录，避免后续对话混乱 | 用户两次明确要求；最新要求规定本轮结构、状态区分与审查方式 | 用户消息，2026-12-31 | 用户已确认；本轮执行 |
| D5 | 下载 InlineHoverReveals、DepthScrollEffects 的参考代码与相关 skills，留待以后使用 | 用户分别提出「下载……skill 和代码」；只要求下载，尚未要求用到网站 | 用户消息，2026-12-31 | 用户已确认；已执行并核对 |
| D6 | 本轮只整理两份记忆文档，不修改产品代码、素材或部署配置 | 用户本轮粘贴的明确要求 | 用户消息，2026-12-31 | 用户已确认；本轮遵守 |

## AI 建议 / 已制作待验收 / 待确认

| 事项 | 内容 | 来源 | 状态 |
| --- | --- | --- | --- |
| 临时占位页 | `index.html`：浅色纸感渐变背景、大标题「你好，我是 Michi。」、GitHub 链接；用来验证发布链路 | AI 制作，用户未明确评价或接受 | 已制作·待验收 |
| 当前技术选型 | 单文件静态 HTML / CSS / JS，无构建步骤 | AI 的实现选择，尚未被用户确认为长期选型 | 待确认 |
| 默认质量约定 | 响应式；键盘 focus / Escape / 触屏可用；`aria-describedby`；`prefers-reduced-motion`；动画用 transform / opacity | AI 起草并写入 `AGENTS.md` | AI 建议（未确认） |
| 示例工作流 | 「本地验证 → commit → push → 追加记录」及具体 commit message 格式 | AI 起草，用户未逐条确认；用户已确认的是要按「部分」记录 | AI 建议（未确认） |
| skills 具体选型 | 20 个相关 skill 的具体名单由 AI 按参考仓库技术栈挑选 | 用户要求下载，但未逐项审核名单 | 已安装，未逐项确认 |
| 未来效果选型 | 是否要做内嵌悬停 / 空间深度滚动，先做哪一种、选哪个 variation | 尚无用户选择 | 待确认 |
| 真实网站内容 | 称呼、简介、栏目、联系方式、作品等 | 用户尚未提供 | 待确认 |
| 视觉方向 | 极简 / 杂志感 / 复古 / 科技感等，或参考图 | 用户尚未提供 | 待确认 |

## 制作与验收状态

| 事项 | 状态 | 证据与备注 |
| --- | --- | --- |
| GitHub 连接 | 已验证 | `gh auth status` 成功；授权后实际 push 成功 |
| 仓库与本地关联 | 已验证 | 日志式 clone；`origin` 指向仓库，分支跟踪 `origin/main` |
| 占位首页 | 已制作·待验收 | `index.html`；提交 `6bc4844`；本地 HTTP 实测；用户未确认设计/文案 |
| GitHub Pages | 已验证（2026-12-31） | 已认证 API：`built`、legacy、`main` / `/`；最近构建 `e9e3ba9`；线上 HTTP 200 |
| `README.md` | 已制作 | 说明网站地址与入口；用户未明确审阅 |
| InlineHoverReveals 参考 | 已下载，未使用、未验收 | 约 3.1 MB；16 种 variation；源码与 AGENTS 说明均在本地 |
| DepthScrollEffects 参考 | 已下载，未使用、未验收 | 约 6.5 MB；12 种 variation；源码与 AGENTS 说明均在本地 |
| 20 个相关 skills | 已安装，可被目录发现 | `~/.dsh/skills/`；安装后会话技能目录已刷新 |
| 真实内容 / 视觉 / 交互 | 未开始 | 都待用户确认 |
| 响应式、键盘、触屏、reduced-motion 验收 | 未进行 | 目前只有占位页，未做正式交互与可用性验收 |
| 本轮记忆文档整理 | 已完成，待用户验收 | 重命名并重排 `AGENTS.md` / `PROJECT_MEMORY.md`（提交 `60da115`）；不改产品文件 |

## 参考资料与 skills 存档

### InlineHoverReveals（内嵌悬停参考）

- 来源：<https://github.com/codrops/InlineHoverReveals>；MIT；参考 commit `a7775557`（2026-11-12）。
- 本地：`references/InlineHoverReveals/`（gitignore，不发布）。
- 内容：16 种效果；`js/hoverCards.js` 为 hover / focus / tap 的通用逻辑；`js/variations/` 与 `css/variations/` 分效果；自带的 `AGENTS.md` 是详细实现说明。
- 技术：GSAP 3.15 的 ScrollTrigger、ScrollSmoother、SplitText；部分效果用 WebGL。
- 状态：仅存档，未用到本站。

### DepthScrollEffects（空间深度滚动参考）

- 来源：<https://github.com/codrops/DepthScrollEffects>；MIT；参考 commit `e785467b`（2026-12-07）。
- 本地：`references/DepthScrollEffects/`（gitignore，不发布）。
- 内容：12 种效果：双圆走廊、Flythrough Gallery、Picture Field Depth of Field、Warp Speed Picture Tunnel、Draining Picture Grid、Folding Picture Walls、Riffling Prints、Spiral Museum Ramp、Enfilade Gallery Rooms、Glass Easels Gallery、Rolling Hills Gallery、Turning Corridors Gallery。
- 技术：three.js r186 WebGPU build（TSL 着色器 + NodeMaterial + 离轴相机）、GSAP 3.15.1 ticker、Lenis 1.3.30、自写弹簧 / 指针 / 倾斜。
- 关键文件：`js/scene.js`、`js/demo.js`、`js/spring.js`、`js/corridor.js`、`js/view.js`、各效果的 `js/index*.js` 和 stage 文件；自带 `AGENTS.md` 有完整架构说明。
- 另存：`references/threejs-docs-llms.txt`（three.js 官方 `docs/llms.txt` 的本地副本）。
- 状态：仅存档，未用到本站。

### 已安装的 skills（在 `~/.dsh/skills/`，不属于仓库）

- **GSAP 官方（8 个）**：`gsap-core`、`gsap-timeline`、`gsap-scrolltrigger`、`gsap-plugins`、`gsap-utils`、`gsap-performance`、`gsap-react`、`gsap-frameworks`。来源 <https://github.com/greensock/gsap-skills>。
- **Lenis 官方（1 个）**：`lenis`。来源 <https://github.com/darkroomengineering/lenis> 的 `skills/lenis`（PR #545 已合入，核对时 commit `a115fba9`）。
- **WebGPU / TSL 专精（1 个）**：`webgpu-threejs-tsl`。来源 <https://github.com/dgreenheck/webgpu-claude-skill>，commit `af2319bd`；含 REFERENCE.md、docs、examples、templates。仓库没有显式 LICENSE 文件。
- **three.js 社区技能包（本次选装 10 个）**：`threejs-fundamentals`、`threejs-geometry`、`threejs-materials`、`threejs-lighting`、`threejs-textures`、`threejs-shaders`、`threejs-postprocessing`、`threejs-performance`、`threejs-interaction`、`threejs-animation`。来源 <https://github.com/CloudAI-X/threejs-skills>（MIT，commit `9dd1234d`），目标 r188；**本站参考代码用 r186，注意版本差**。
- **three.js 官方**没有 Agent Skill；官方给 LLM 的指南是 <https://threejs.org/docs/llms.txt>（已保存副本）。
- **注意**：`references/*/AGENTS.md` 是参考仓库自己的说明，不等于本项目的规则；优先级低于本文件、`AGENTS.md` 和用户最新指示。

## 踩过的坑

- 初始环境没有 `gh`，已有 SSH key 也未被 GitHub 接受，且没有保存 GitHub HTTPS 凭据；最终安装 `gh 2.108.0` 并用 GitHub 设备授权 + HTTPS。
- Homebrew 在当次沙盒中报目录不可写，不能据此认为目录归属错误；改用官方 release 包安装到 `~/.local/bin/gh`。
- 沙盒下无法创建 pty，`gh auth login --web` 交互管道失败；改用 GitHub 设备流（一次性码）完成授权。
- 沙盒下普通命令读不到 macOS keyring，`gh auth status` 可能报 token invalid / 401，但 token 实际有效（当时用授权环境验证成功）；需要用已授权环境读取凭据后再判断。
- 2026-12-31 某次 `github.com` 被 DNS 解析到不可达地址（api.github.com 仍正常）；用 `curl --resolve github.com:443:<GitHub IP>` 才完成 OAuth token 交换。根因未确认，遇到超时不要先断定是登录失效。
- `raw.githubusercontent.com` 多次超时；GitHub API（`api.github.com` 的 blob / tarball 接口）更可靠；参考包下载正常后已做本地内容检查。
- 未认证请求 GitHub Pages API 返回 404，但线上页面 HTTP 200；用已授权的 `gh api` 才读到 `status: built` 与构建提交。不要把未认证 404 当作站点不存在。
- macOS 是大小写不敏感文件系统；把 `project_memory.md` 改成 `PROJECT_MEMORY.md` 用了临时中间名 `git mv`，否则 git 不会记录大小写变化。

## 下一步边界

- **现在停在这里**：本轮仅整理两份文档。`index.html`、`README.md`、`references/`、`.gitignore`、依赖、GitHub 仓库设置、Pages 配置都不动。
- **需要用户先给方向**：真实内容（称呼、简介、栏目等）、视觉方向、先做内嵌悬停还是空间深度滚动，以及如果做，选哪种具体效果。
- **不要把参考当已批准方案**：下载了 InlineHoverReveals / DepthScrollEffects 及 skills，只说明“以后可能用”，不代表用户已决定采用其技术栈、效果或设计。
- 用户确认方向后，再做小步原型：先选一个效果、明确范围、本地验证（含键盘 / 触屏 / reduced-motion），然后更新项目记忆并汇报。

### 仍需用户确认

1. 个人网站的真实内容：怎么称呼、简介、栏目、联系方式、作品等。
2. 视觉方向：极简 / 杂志感 / 复古 / 科技感，或参考图。
3. 先做哪个方向：内嵌悬停显现，还是空间深度滚动？具体想参考哪一种效果？
4. 是否接受当前占位页的文案和样式（还是直接重做）？
5. `AGENTS.md` 中「AI 起草 / 待确认」的默认质量约定与工作流是否认可、需要修改哪些？

## 制作历史（可追溯）

### 2026-12-31 · 初始 — 仓库基线

- 来源：`git log`（`8574db9 Initial commit`）、GitHub API。
- 内容：GitHub 仓库 `Michi12138/Michi12138.github.io` 建立，初始只有一个 README。
- 状态：已发生事实。

### 2026-12-31 · 第 1 部分 — GitHub 连接与网站上线

- 做了什么：安装 `gh 2.108.0` 到 `~/.local/bin/gh`；通过 GitHub 设备授权登录 `Michi12138`；`gh auth setup-git`；克隆仓库到本地；设置本仓库提交身份；写占位首页 `index.html` 与 `README.md`；提交 `6bc4844` 并 push 到 `main`。
- 验证：GitHub Pages 构建成功；访问 <https://michi12138.github.io/> 返回 HTTP 200，标题与占位文案正确。
- 状态：链路已完成并验证；占位页本身仍待用户验收。
- 来源：用户对话、「ok了」、`git log`、GitHub / Pages API。

### 2026-12-31 · 第 2 部分 — 内嵌悬停参考、GSAP skills 与最初版记忆

- 做了什么：研究 `codrops/InlineHoverReveals`（无 `SKILL.md`，只有很长的 `AGENTS.md`）；下载 8 个 GSAP 官方 skills 到 `~/.dsh/skills/`；下载参考代码到 `references/InlineHoverReveals/` 并 gitignore；新建最初的 `AGENTS.md` 与 `project_memory.md`；commit `90d55d0`。
- 验证：参考目录存在（16 variations）；GSAP skills 出现在技能目录。
- 状态：已执行；当时文档为 AI 起草，后续已被本版取代（旧结构/旧文件名已失效）。
- 来源：用户请求、Git log、本地文件检查。

### 2026-12-31 · 第 3 部分 — 空间深度滚动参考与 skills

- 做了什么：研究 `codrops/DepthScrollEffects`；下载到 `references/DepthScrollEffects/`（12 种、约 6.5 MB）并 gitignore；安装 Lenis 官方 skill、`webgpu-threejs-tsl`、10 个 three.js 主题 skills；保存 `references/threejs-docs-llms.txt`；commit `e9e3ba9`。
- 验证：参考目录存在；20 个相关 skill 目录存在且出现在可用目录。
- 状态：已执行；只作存档，未用到网站页面。
- 来源：用户请求、Git log、GitHub API、本地文件系统。

### 2026-12-31 · 第 4 部分 — 跨对话项目记忆整理（本轮）

- 做了什么：按用户粘贴的新要求，检查项目结构、文件状态、Git 与线上；把 `project_memory.md` 改名为 `PROJECT_MEMORY.md`；重写为「当前快照 → 已确认决定 → AI 建议/待确认 → 制作与验收状态 → 参考资料与 skills → 踩过的坑 → 下一步边界 → 制作历史」；把 `AGENTS.md` 收短为入口，明确授权边界与完成标准。
- 明确没做：没有改 `index.html`、`README.md`、`references/`、`.gitignore`、依赖、GitHub 设置或 Pages 配置。
- 验证已完成：章节齐全，内部链接与路径存在，`git diff --check` 通过；改动只涉及两份文档，未改产品文件；线上仍 HTTP 200。第一次整理提交 `60da115`，之后的小修正见 `git log`。
- 状态：已整理，待用户验收。
- 来源：用户本轮 RTFD 指令、`git status`、`git log`、GitHub API、`gh api`、`curl`。
