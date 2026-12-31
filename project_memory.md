# 项目记忆：Michi 的个人网站

最后更新：2026-12-31

> 维护规则：每完成「一部分」建设，就更新顶部「当前状态」「下一步」，并在「进度日志」按日期追加一条。历史记录只修正错误，不删除。

## 当前状态（2026-12-31）

- **阶段**：基础链路已完成；真实内容与视觉设计尚未开始。
- **线上页面**：GitHub Pages 已构建成功，<https://michi12138.github.io/> 可访问（HTTP 200），标题为「Michi · 个人网站」。
- **当前页面**：临时占位首页，浅色纸感渐变背景 + 大标题「你好，我是 Michi。」+ GitHub 链接。
- **最近代码提交**：`6bc4844` `feat: add initial personal homepage`
- **下一步**：等用户提供真实内容（称呼、个人介绍、栏目、风格）。之后优先尝试「内嵌悬停显现」交互。

## 固定信息

| 项目 | 值 |
| --- | --- |
| 所有者 | Michi（GitHub 登录名 `Michi12138`） |
| GitHub 仓库 | <https://github.com/Michi12138/Michi12138.github.io> |
| 线上地址 | <https://michi12138.github.io/> |
| 本地目录 | `/Users/michi/Downloads/个人网站` |
| 分支 / 发布 | `main`，GitHub Pages legacy build，源为 `/` |
| 技术栈 | 纯静态 HTML / CSS / JS，无构建步骤 |
| Git 提交身份 | `Michi12138 <374169052+Michi12138@users.noreply.github.com>`（本仓库本地配置） |
| GitHub CLI | `gh 2.108.0`，安装于 `~/.local/bin/gh`；登录账号 `Michi12138`，凭据在 macOS 钥匙串；已执行 `gh auth setup-git` |

## 参考资料与 skills 存档

### Codrops InlineHoverReveals（代码参考）

- 来源：<https://github.com/codrops/InlineHoverReveals>
- 许可：MIT（Copyright Codrops）
- 参考版本：commit `a7775557`（2026-11-12）
- 本地位置：`references/InlineHoverReveals/`（已 gitignore，不会发布到网站）
- 内容：16 种内嵌悬停显现效果（Backdrop、Slow Scan、Orbit、Filmstrip、Entry、Signal、On Air、Afterglow、Instant、Doors、Departures、Scrub、Rewind、Slats、Register、Focus Pull）
- 重点文件：`js/hoverCards.js`（hover/focus/tap 通用逻辑）、`js/variations/`、`css/variations/`、`AGENTS.md`（4 万多字的实现说明）
- 技术：GSAP 3.15 的 ScrollTrigger、ScrollSmoother、SplitText；部分效果用 WebGL
- 状态：仅下载作参考，还没有用到页面上

### GSAP 官方 skills（已安装）

- 来源：<https://github.com/greensock/gsap-skills>
- 安装位置：`~/.dsh/skills/gsap-*`（DSH 用户级 skills，当前会话已出现在技能目录）
- 共 8 个：`gsap-core`、`gsap-timeline`、`gsap-scrolltrigger`、`gsap-plugins`、`gsap-utils`、`gsap-performance`、`gsap-react`、`gsap-frameworks`
- 与本项目最相关：`gsap-core`、`gsap-timeline`、`gsap-scrolltrigger`、`gsap-plugins`、`gsap-utils`、`gsap-performance`
- 备注：GSAP skills 是官方 AI 编程代理技能，不是仓库里自带的 SKILL.md（InlineHoverReveals 仓库里没有 `.claude` / `SKILL.md`，只有 `AGENTS.md`）

## 进度日志

### 2026-12-31 · 第 1 部分 — GitHub 连接与网站上线

- 检查发现：本机有 Git，但没装 `gh`；已有的 SSH key 不被 GitHub 接受，也没有保存 GitHub HTTPS 凭据。
- 安装 GitHub CLI 2.108.0 到 `~/.local/bin/gh`（Homebrew 受目录权限限制，最终用了官方 release 包）。
- 通过 GitHub 设备授权登录为 `Michi12138`；凭据存 macOS 钥匙串，`gh auth setup-git` 配置了 Git 的 HTTPS credential helper。
- 用户创建了公开仓库 `Michi12138/Michi12138.github.io`；本地目录克隆该仓库，配置了仓库级提交身份。
- 写了占位首页 `index.html` 和 `README.md`，提交 `6bc4844` 并推送到 `main`。
- GitHub Pages 构建成功（状态 `built`），访问 <https://michi12138.github.io/> 返回 200，页面内容验证通过。
- 决定：个人网站用 `<username>.github.io` 用户站点，访问最省事；先发占位页验证完整链路。

### 2026-12-31 · 第 2 部分 — 悬停参考、skills 与项目记忆

- 研究用户给的 <https://github.com/codrops/InlineHoverReveals>：仓库没有 `SKILL.md`，`AGENTS.md` 是项目实现说明。
- 找到并下载了 GSAP 官方的 8 个 agent skills，已安装到 `~/.dsh/skills/`，技能目录已刷新可见。
- 下载 InlineHoverReveals 整份参考代码到 `references/InlineHoverReveals/`，`.gitignore` 排除发布。
- 新建 `AGENTS.md`（给后续 agent 的工作约定，要求先读本文件）和本文件（进度记忆）。
- 决定：以后按「一部分 = 一次可验证的小改动」记录；每部分记录日期、改动、验证、决定、下一步和 commit。

## 下一步

- [ ] 从用户那里收集个人网站的真实内容：称呼、简介、栏目（关于、作品、文章、联系方式等）。
- [ ] 确认视觉方向（极简 / 杂志感 / 复古 / 科技感等，或参考图）。
- [ ] 选定要做的内嵌悬停效果（从参考的 16 种里选，或按用户想法原创）。
- [ ] 做第一版正式首页，接入所选悬停交互，并验证键盘、触屏与 reduced-motion。
