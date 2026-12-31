# AGENTS.md

这是给后续接手本项目的 AI agent 和开发者的工作约定。开始工作前，请先读 [project_memory.md](project_memory.md)。

## 项目概况

- 所有者：Michi（GitHub: Michi12138）
- 线上网站：<https://michi12138.github.io/>
- GitHub 仓库：<https://github.com/Michi12138/Michi12138.github.io>
- 本地目录：`/Users/michi/Downloads/个人网站`
- 技术栈：纯静态 HTML / CSS / JS，无构建步骤
- 发布：GitHub Pages，`main` 分支根目录，首页是 `index.html`
- 交流语言：中文

## 开始工作前

1. 读完 `project_memory.md`，尤其是「当前状态」「下一步」和最近的日志。
2. 运行 `git status` 查看未提交的改动，不要覆盖用户的工作。
3. 动画 / 3D / 滚动相关任务先加载对应的 skill（GSAP、Lenis、three.js、WebGPU/TSL，见下方「已安装的 skills」）。

## 当前方向

- 用户接下来想做「内嵌悬停显现」(inline hover reveal)：在正文中悬停或聚焦某个词，就地展开补充说明、图片或动效。
- 参考代码已下载到 `references/InlineHoverReveals/`，**已 gitignore，不随网站发布**。
  - 来源：<https://github.com/codrops/InlineHoverReveals>（MIT，commit `a7775557`）
  - 包含 16 种 variation、`js/hoverCards.js` 通用逻辑，以及一份很详细的 `AGENTS.md`。
  - 用它的思路做原创实现；若大段复制代码，保留 MIT 版权声明并注明来源。
- 用户也想做「空间深度滚动」(depth scroll)：滚动带你穿行图片组成的三维空间（深度场、隧道、螺旋坡道、画廊房间等）。
  - 参考代码在 `references/DepthScrollEffects/`（MIT，commit `e785467b`，12 种效果，**已 gitignore**）。
  - 技术：three.js r186 WebGPU/TSL、GSAP ticker、Lenis 1.3.30、自写弹簧。先读它的 `AGENTS.md` 和 `js/demo.js` / `js/scene.js`。
- 当前 `index.html` 是临时占位页（浅色纸感背景、大字标题、GitHub 链接），不是最终设计。

## 已安装的 skills

官方 GSAP skills 已安装到 `~/.dsh/skills/gsap-*`：

- `gsap-core`、`gsap-timeline`、`gsap-scrolltrigger`、`gsap-plugins`（含 ScrollSmoother / SplitText）、`gsap-utils`、`gsap-performance`
- 另外也装了 `gsap-react`、`gsap-frameworks`，以后换 React / Vue 时可用。

InlineHoverReveals 用到 GSAP 3.15 的 core、ScrollTrigger、ScrollSmoother、SplitText；做本项目时优先用 `gsap-core`、`gsap-plugins`、`gsap-scrolltrigger`、`gsap-timeline`、`gsap-utils`、`gsap-performance`。

来源：<https://github.com/greensock/gsap-skills>

### Lenis、three.js 与 WebGPU/TSL

- Lenis 官方 skill：`lenis`（`~/.dsh/skills/lenis/`，来自 <https://github.com/darkroomengineering/lenis> 的 `skills/lenis`）。
- 社区 WebGPU/TSL 专精 skill：`webgpu-threejs-tsl`（`~/.dsh/skills/webgpu-threejs-tsl/`，含 REFERENCE、docs、examples、templates）。
- three.js 社区技能包（CloudAI-X，MIT，目标 r188）已装 10 个相关主题：`threejs-fundamentals`、`threejs-geometry`、`threejs-materials`、`threejs-lighting`、`threejs-textures`、`threejs-shaders`、`threejs-postprocessing`、`threejs-performance`、`threejs-interaction`、`threejs-animation`。
- three.js 官方没有 `SKILL.md`；官方 LLM 指南 <https://threejs.org/docs/llms.txt> 的本地副本在 `references/threejs-docs-llms.txt`。
- 版本提醒：DepthScrollEffects 用的是 vendored three.js r186，社区技能包面向 r188；有冲突时以当前代码的 r186 API 为准，别贸然升级。

## 每一部分工作的流程

把一次可验证的小改动当作「一部分」：

1. 改代码并本地验证（可运行 `python3 -m http.server 8000`）。
2. `git add` / `git commit`（如 `feat: ...`）。
3. `git push origin main`，GitHub Pages 会自动重建。
4. 更新 `project_memory.md`：改「当前状态」「下一步」，在「进度日志」追加一条（日期、做了什么、验证、决定、遗留问题）。
5. 记录 commit 短哈希，方便以后追溯。

不要重写历史日志；旧决定错了就新增一条纠正。

## 体验与代码约定

- 响应式，手机和桌面都要能用。
- 悬停交互必须能用键盘 focus 触发，支持 Escape 关闭，触屏可点击打开；用 `aria-describedby` 关联说明（参考 InlineHoverReveals 的 `.term` / `.card` 做法）。
- 同时只开一张卡片；处理 `prefers-reduced-motion`（GSAP 用 `gsap.matchMedia()`）。
- 动画优先动 `transform` 和 `opacity`，避免频繁触发布局。
- 不提交 token、密钥或 `.env`；发布目录里不要放 `references/`。
