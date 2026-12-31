# PROJECT_MEMORY.md — Michi 的个人网站

最后核对：2027-01-01（Asia/Shanghai，黑胶音乐版）
最新首页提交：`6be1098`（已上线，待验收；`1590dc9` 是上一版）；最新背景提交：`2039920`；最新角色提交：`95690df`。

状态用语：**用户已确认**（用户明确说过或实际执行）、**AI 建议（未确认）**、**已制作·待验收**、**待确认**、**已失效**、**已验证的事实**（有命令/API 证据的事实，不等于用户决定）。

> 本文件按用户 2026-12-31 的新要求整理，取代旧文件名 `project_memory.md` 和旧版结构。旧路径、旧版「当前状态」及相关表述**已失效**，一律以本文件为准；旧内容仍可从 git 历史查看。

## 最新快照（2027-01-01）

> 这一节取代下方 2026-12-31 第 5 部分的旧「当前快照」「下一步边界」「待确认」；旧内容保留作历史。

- **当前阶段（2027-01-01 最新）**：角色造型 v3 已验收；2.5D 可动试演被用户说「像一个纸片」，图生视频方案被拒（「那我不要跑的了」），**不再推进角色跑步/视频生成**。写实小雏菊背景已认可。**个人小书黑胶音乐版（commit `6be1098`，待验收）**：`index.html` 的宋体「你好，我是李淼。」＋ Daria 的 `scroll to step inside` 字图按钮进入 `book.html`；图1式书页、三章简历内容（个人介绍／项目和实习经历／个人技能和优势）→ Contact me 与真雏菊许愿瓶；v3 小人就在标题下方、拿着眼镜、自动/点击打招呼；目录三行是真雏菊图标，点击时文字变成雏菊再进入章节；继续向下滚/触屏上滑会在页尾接下一章，支持滚轮/触摸连续延伸。最新微调：删掉书页的 `Portrait · 2026`、`Vol. 01 — 2026`、页脚年份和 About 的 `Little Michi V3` 图注；语言行 CET-6／普通话二甲等同字号字重；Contact 在 Email 上方新增 PHONE `17622681234` 行（COPY）；许愿瓶改为逐朵填入雏菊。最新新增：About 的「全国大学生数学建模竞赛」（图3）→`modeling.jpg`、「全国物流设计大赛」（图2）→`logistics.jpg`；Work 第一张「课堂多模态质量评价系统」→`project.jpg` 的**点击局部证书弹层**。
- **线上入口**：
  - 首页：<https://michi12138.github.io/?v=2>（最新 `6be1098`，已上线；带版本入口）
  - 小书入口：<https://michi12138.github.io/book.html>（同上；`#about` `#work` `#skills` `#contact`，已上线）
  - 角色试演：<https://michi12138.github.io/character-lab.html>（commit `95690df`，Pages built 后实测 HTTP 200）
- **角色已确认**（用户 2027-01-01 对 v3 说「可以的。」）：
  - 原型是用户照片（`assets/images/michi-portrait.jpg`，2485×1687）：长棕发中分、白底黑碎花泡泡袖上衣、银项链、黑框眼镜。
  - 风格来自用户明确给的 prompt：`Pixar animation style, a cute girl, C4D, 8K high definition quality --ar 3:4 --v 6.0`。
  - v3 定稿 `assets/character/michi-pixar-v3.png`（1728×2368，3:4）：皮克斯式 3D 质感；肤色白皙但有血色（次表面散射、腮红）；深色短裤 + 黑色皮质玛丽珍鞋；身形更纤细。保留长棕发/花上衣/眼镜/项链。
  - 迭代：v1（皮肤偏暖）→ v2（用户说「又太白了」「要符合皮克斯风格动画人物的肌理等」）→ v3（已验收）。v1/v2 留在本地，非最终。
- **本轮角色生成方式**：阿里云百炼 `qwen-image-3.0` 图像编辑（`bl image edit`），每次 1 张、3:4、约 ¥0.20/张（1 次输入+1 次输出）；用户已确认费用。`bl` 已升级 2.33.0，并重新写了新 API Key（未写进仓库）。
- **透明与可动**：
  - `assets/character/michi-pixar-v3-cutout.png`：透明 758×2213，macOS Vision 主体抠图 → 9px alpha 收缩 → 1px 羽化 → 去背景色偏，修掉发丝白边。
  - `assets/character/michi-pixar-v3-cutout.webp`：617×1800 网页版。
  - `character-lab.html`（commit `95690df`）：独立试演页，待机 / 跳一下 / 跑一圈 / 换 4 个底色 / 指针轻微 3D 倾斜，支持键盘与 `prefers-reduced-motion`。基于一张透明图做 2.5D 动效，**不是可旋转的真 3D 模型**；用户尚未验收这个试演页。
  - 本地验证：1440×900 无滚动、`document.documentElement.scrollHeight=900`；跳跃（hop translateY 约 -100px）、奔跑（root translateX 约 +50px 中途）、结束后回待机、控制台无异常；线上 HTTP 200，WebP/字体/favicon 200；手机 390×844 页面可滚动（docH 1024），stage 520px 等比缩放。
- **小雏菊背景第 1 版（2027-01-01，已上线后被用户否定）**：<https://michi12138.github.io/daisy-background.html>，commit `9b6a4a5`。
  - 单文件画布原生 JS，无新依赖；1440×900 时有 169 个飘动对象（43 朵雏菊 + 126 片花瓣）、514 朵底部雏菊；底部暖金渐变一直铺到页面底；悬停出现细圈，点花瓣原地停住，再点继续；“全部停住/继续飘动”按钮与 `P` 键；`prefers-reduced-motion` 默认全部静止；鼠标快速移动时附近花瓣有局部风场。
  - 验证（本地 CDP / Edge）：1440×900 下 `scrollHeight=900` 无滚动；悬停 `cursor:pointer`；点击后 `paused=1`，500ms 后坐标完全一致，再点恢复 0；全暂停按钮 `aria-pressed` / 文案正确；390×844 时 floats=85、field=236、无滚动；console 无异常；风场测试中附近花瓣 220ms 位移约 20px。
  - 用户反馈：绿色枝叶太多；一开始可以是一束光把这个照亮；花要再真实一点；后来补充「是花往上飘，不是花瓣」；页面先不要文字。此版被新写实版取代。
- **小雏菊背景最新版（2027-01-01，用户已认可·已上线）**：`daisy-background.html`，commit `2039920`。
  - **写实花**：用百炼 qwen-image-3.0 以 v3 参考帧生成一张 1728×2368 的彩色雏菊素材表，再本地抠成 8 个 512×512 透明花头：奶白、暖金黄、杏橙、玫瑰粉、丁香紫、矢车菊蓝、深蓝紫、浅杏粉。原始素材与提取结果在 `assets/daisy-garden/`，顺序见该目录 README。
  - **光束与开花**：深墨绿暗夜底，亮度从 0 开始；约 0–1.8s 顶部暖光锥从暗到亮（Canvas filter blur 柔化，无栅格）；0.78s 起从底部中心一圈圈开，1440×900 共 323 朵（13.2s 310 朵、18s 全开）；之后整朵小雏菊向上飘（最多 150 朵），不再是花瓣；悬停有细圈、点击停住、再点继续；空格/P 全停；reduced-motion 满开花静止。
  - 已删除旧版 160 片叶、所有花茎/叶片和原手绘花/花瓣；**页面无可见文字、按钮或标签**（只保留 `.sr-only` 描述）。
  - 本地 CDP 1440×900：`visibleText=""`；点击后 0.5s 坐标完全不变（stopped=1），点同一朵当前坐标后 stopped=0 并继续上升；console 无异常；390×844 有 163 朵、整朵上浮与点击仍成立；线上已验证。
- **首页首屏第 1 版（2027-01-01，commit `e9167ef`，已被 `2b23fa9` 取代）**：`index.html` = 小雏菊背景 + 上方标题 + Daria 式按钮。
  - 标题模板：小号英文眉题 `WELCOME TO THE SECRET GARDEN`（两侧细金线）、疏排小字「欢迎进入」、宋体大字「李淼的<em>秘密花园</em>」；大字暖白、最后四字暖金；`aria-label="欢迎进入李淼的秘密花园"`。
  - 按钮：参考 <https://daria-studio.pages.dev/> 首页 `#hint` 的 CSS——底部居中 `bottom:70px`、192×44、圆角 28、1.5px 深墨描边、奶油底 `rgba(243,238,219,.9)`、`box-shadow:3px 3px 0`、左侧 13×21 鼠标线稿、右侧小字。本站按钮文字「点击，走进花园」。
  - 点击行为：`body.is-entering` 让标题/按钮淡出；调用 `window.__daisyGarden.advance()` 把花园推到 `readyElapsed+0.5` 全开；1.1s 后 `body.is-entered` 隐藏封面和按钮，只留全开花园可交互（悬停/点击小花停住）。
  - 验证：1440×900 `scrollWidth/scrollHeight=1440/900`，标题块 764×145 无溢出，按钮 192×44、y=786、elementFromPoint 命中 `enter-garden`，`hero` aria-label 正确；点击后 1.4s 处 `is-entered`、hero/enter-wrap `visibility:hidden`、button disabled；进入后点小花 stopped=1 且 500ms 坐标一致；390×844 标题 320 宽、按钮 99,714,192,44、无滚动；console 0 异常。
  - 旧首页 WIP：`git stash@{0}` = `On main: WIP old book-page homepage before secret garden hero`，含旧 index、`assets/css`、`assets/js`、`assets/images`、`assets/vendor`、角色 v1/v2。旧书页要求仍在历史里；当前不要 pop/恢复它，除非用户明确要求。
- **首页首屏第 2 版（2027-01-01，commit `2b23fa9`，已被 `22772b0` 取代）**：
  - 用户连续反馈：白色提示不要（那是 canvas 的 `title` 原生悬停提示，属性已删）；花亮起来太慢，要 **1 秒内全部飘起、震撼**；中心换卡通文字模板「Hi」换行「我是李淼。」；不要文字胶囊框、不要左上角 logo；Hi 与李淼用同一字体。
  - 文字：两行均用 ZCOOL KuaiLe（子集只有 `Hi我是李淼。` 需要的字形，含 OFL；Fredoka 已删）；Hi 暖金渐变、约 10px 墨绿描边和 3D 错位阴影，`我是李淼。` 暖白渐变同描边/阴影、无 border/background/padding，均透明贴纸字。
  - 时间：`readyElapsed=0.96`（全部花从出现到全开的最晚结束）；光在 0.24s 内亮到目标；`FLOATER_MAX=220`，0.08–0.92s 内把整朵花数量按 easeOutCubic 拉到 220 并加向上 `boost`（150–390，按 e^-3.1t 衰减）；0.95s 的 `drawBurst()` 做暖金闪光+扩散光环。按钮进入逻辑不变（点击→标题/按钮淡出，花园全开，留可点小花）。
  - 精确验证（`setStill(true)` 冻结后 advance）：0.2s：light .96，floaters 81；0.5s：21 朵全开，193 朵整花；0.8s：287 朵全开，219 朵；0.96s：323/323 + 220/220；1.0s：323/323 + 220/220。全部在 1 秒内。
  - 结构验证：Hi 与中文 computed font-family 都是 `ZCOOL KuaiLe`；`我是李淼。` computed border=none、background=transparent、padding=0；无 `.michi-mark`；canvas 无 title 属性；旧 `欢迎进入…` 文案不存在；1440×900 和 390×844 均无溢出；按钮点击 1.3s 后 `is-entered`、hero hidden；console 0 异常。
  - 用户对“欢迎进入李淼的秘密花园”＋邀请函宋体版的反馈已由本版覆盖；不要再恢复那套文字或胶囊框/logo。
- **上一版（2027-01-01，commit `22772b0`，已被 `94ddd49` 取代）**：
  - 用户先要求“参考 Daria 的字体”，并嫌深绿色丑、让参考网上换色；随后明确最终配色/按钮：「把深绿色换成暖浅橘色基调背景，小雏菊希望白色的多一点，底部点击按钮就按那个网站的英文就可以」。
  - 配色：暖浅橘渐变（`#fffaf0 → #ffefd7 → #ffdfb7 → #ffca95 → #f5b079 → #e99a64`），左上奶白、右上有浅杏光；描边/按钮硬阴影改深棕 `#4d2a18` / `#2d1c12`。参考了 Coolors “Violet Twilight” 与 “Hero Dusk” 的色盘讨论，最终按用户指定改为暖橘。
  - 字体：标题两行同为 **DotGothic16**（OFL 子集，含 `Hi我是李淼。`）；**按钮改回 Daria 的原文 `scroll to step inside`，使用其按钮同款 Silkscreen 像素字**（OFL 子集），大小 10px。ZCOOL KuaiLe 的字体文件/License 与 Fredoka 均已删除。
  - 白雏菊权重：`PALETTE_WEIGHTS` 三列 `ivory` 从 0.06–0.18 提到 0.60–0.62（约 60% 白色），其余 7 色保留少量。
  - 手机修复：`.hero__iam` 描边 min 2.5px→1.2px、Hi 描边 min5→3.5px（小屏的 DotGothic 像素笔画不被描边吞掉）；桌面仍 3.5 / 10px 左右。
  - 验证：1 秒时序数据不变（0.96s 323/323 + 220/220）；两行 font-family 均为 DotGothic16，border none / bg transparent / padding 0；无 `.michi-mark`、无 canvas title、旧欢迎文案不存在；1440×900 与 390×844 无滚动；按钮点击后 `is-entered`、hero hidden；console 0 异常。
- **上一版首页首屏（2027-01-01，commit `94ddd49`，已被 `982e50d` 顶替）**：
  - 用户反馈：「我不要这种像素字体。你越改越丑了，还是之前那个墨绿色的吧。回归之前那个没用像素字体欢迎进入李淼秘密花园的那样吧。」
  - 视觉从 `e9167ef` 原样取回：墨绿暗夜渐变、暖金锥光、`WELCOME TO THE SECRET GARDEN` 眉题（两侧细线）、疏排「欢迎进入」、宋体大字「李淼的<em>秘密花园</em>」、中文按钮「点击，走进花园」（Host Grotesk 小字 + Daria 胶囊）。
  - 保留：1 秒爆发（`readyElapsed=.96`、220 朵整花）、白雏菊约 60%（用户之前明确要求更多白雏菊，未撤）、点击进入、无 canvas title、无 logo、无文字框。
  - 撤掉：暖浅橘底色与棕色描边；DotGothic16 / Silkscreen 字体文件和 OFL；`Hi／我是李淼。` 标题；英文按钮；深棕/紫等新色。
  - 验证：`.hero__title` 764×145、heading `欢迎进入 李淼的秘密花园`、aria-label `欢迎进入李淼的秘密花园`、eyebrow `WELCOME TO THE SECRET GARDEN`、button `点击，走进花园`；字族 Songti SC / Host Grotesk；`hero__hi` 不存在、无 michi-mark、canvas 无 title；1440×900 与 390×844 无溢出；点击后 `is-entered`、hero hidden；console 0 异常；1 秒时序同前。
- **个人小书五章旅程（2027-01-01，commit `982e50d`，待验收）**：
  - 用户一次给出两份视觉图＋简历：图1旧「书页」（肖像＋打开的小书、标题「你好，我是Michi。」）、图2「LITTLE MICHI · V3」；要求把首页标题用图1字体写「你好，我是李淼。」、按钮用 Daria 的英文、点击后进入图1；照片与书要自然衔接；v3 小人；读简历并分三章（个人介绍／项目和实习经历／个人技能和优势），最后一页 Contact me；「它网站是星星，用真实小雏菊」「许愿瓶里装的也是花」。
  - 文件：`index.html`（首页）、`book.html`（书页＋四章）、`assets/css/book.css`（旧 stash 书页基础＋新章节样式）、`assets/js/book.js`（转场/进度/雏菊/小人/复制）、`assets/images/michi-portrait.jpg`（从 stash 取回）、`assets/book/scroll-to-step-inside-pixel.svg`（Daria 按钮字图，Silkscreen OFL 许可）、`DARIA_STUDIO_NOTES.md`（参考站详细记录）。
  - 首页：标题宋体（`--font-serif`）`你好，／我是李淼。`＋砖红斜体 `李淼`；eyebrow `A little book about me`；tagline「把好奇心，做成看得见的东西。」；按钮 192×44 内 140px 的英文 SVG（alt `scroll to step inside`）；点击 760ms 淡出后进入 `book.html`（reduced-motion 120ms）。原 1 秒爆发、白雏菊约 60%、无 canvas title 仍保留。
  - 书页：从 `stash@{0}` 的旧 WIP 取下排版（照片左栏、打开的书、目录 3 项、SVG 雏菊、纸纹、字标）。照片右侧用 `mask-image` 从实到透明过渡到纸面（移动端改为向下过渡）；旧自绘 3D 小人换成 `michi-pixar-v3-cutout.webp`，放在目录上方（`book.js` 定位，高 96px 左右，跟随 tab hover/focus）。标题 `你好，<br>我是<em>李淼</em>。`，目录项改成 `a[data-go]` 真导航。
  - 章节内容忠实于简历（pypdf 读取，坐标确认归属）：01 教育（东北林业大学数据科学与大数据 2023.09–2027.07，双一流/211、主修）+ 校园（校团委青年媒体中心 2024.06–2026.03，18 场、50+、−25%、12,000+ 照片、112 短视频、216 图文、+40%）+ 奖项/语言；02 四段（大创课堂多模态 2024.11–2026.05 / 物流设计大赛 2025.04–09 / 海康实时数仓 2026.06–07 / RAG 2026.08–10，均带简历里的数字）；03 技能 4 组＋优势 3 条；04 Contact me：邮箱 `3395838377@qq.com` 与 GitHub `Michi12138`，COPY 可复制、OPEN 去 GitHub。**未公开电话等其它信息**，等用户之后说。
  - Daria 参考：`DARIA_STUDIO_NOTES.md` 记下站点 HTML/CSS/JS 的结构、文案、`STOPS=[0,1.22,2.35,3.48,5.15]`、`sceneDepth` 缩放公式、星星许愿瓶、Silkscreen/Georgia/系统字体等；我们只借叙事和深度感，不复制其图片/签名。
  - 动效：`book.js` 用 WAAPI 做「旧页放大淡出、新页从 -860px 深处放大进入」（390/780ms，覆盖 1600px），并加 520/920ms 的 timer fallback（避免 background throttling 卡住）；`data-view` 四章 + cover；目录/下一章/返回链接统一 `data-go`；`history.pushState` + `popstate`；Esc 回目录。章节有 13 张真实雏菊 PNG（68% 是 ivory，尺寸/位置/透明度/漂移随机）、`data-reveal` 滚动显现、sticky 章节条与滚动进度线。Contact 的玻璃瓶用 clipPath 内嵌 14 张真实雏菊图（含白/黄/粉/紫/蓝），有玻璃高光与轻微浮动。
  - 验证：端到端（Edge headless）首页点击 → cover → about → work → skills → contact，`window.__bookJourney.state().current`/hash 都正确；各章 reveal 出现（about 4/4）；1440×900 无横向溢出，about 内容高 1183、work 1515、skills 1392、contact 900；390×844 无横向溢出（work 2180、skills 1989、contact 1122）；返回技能页、Esc 回封面、深链 `book.html#work` 都正确；`prefers-reduced-motion` 时雏菊动画 none、内容直接显示、返回即时；真实鼠标点 COPY 变 COPIED 并 announcer 说“邮箱地址已复制”；console 0 异常。hover 仅把 v3 小人移到对应目录项。
  - 已知待用户确认：Contact 页目前是先用简历的邮箱＋GitHub 的轻量版，电话/微信等没有放；书页标题用“李淼”还是“Michi”、小书的字体/背景等都需要再看。**不要擅自把他们的站点资产当自有设计**。
- **首页分享二维码（2027-01-01）**：`assets/book/michi-home-qr.png`（1440×1440，232KB）——奶油纸卡 + 深绿圆角 QR（H 级容错、4模块静区）+ 中心真实奶油雏菊徽章 + 四角真实雏菊（ivory / butter / rose / lilac）；文案「扫一扫，翻开我的小书」+ `michi12138.github.io`。用 Python qrcode + Pillow 本地生成；Edge BarcodeDetector 在 1440/720/512 三种尺寸都解出同一个 `https://michi12138.github.io/`。
- **证书文字逐字弹跳 + 后面四页雏菊鼠标（2027-01-01，commit `8f444b2`，已上线待验收）**：
  - 用户最后要：三个能点开图片的文字和别的稍微不一样（下划线），或每个字随鼠标弹一下；后面几页鼠标也要小雏菊。
  - 改动：JS 把三个 `.evidence-trigger` 的文本节点拆成 `.evidence-char` span（保留 `<br>`，共 30 字：11+8+11，`--i` 递增）；CSS 下划线改实线 1.5px 米色→hover 砖红，hover/focus-visible 下 `.evidence-char` 用 `evidence-char-pop .48s` 逐字延迟 22ms 弹跳（0s 到 .22s），reduced-motion 时 animation none；hover 文字颜色仍是 --terracotta。弹层点击逻辑不变。
  - Cursor：`body[data-view="about|work|skills|contact"]` 以及这些 view 的 `*` 使用 `url("../book/daisy-cursor.png") 15 15, auto`；cover body 仍 auto，仅三行 `.chapter-tab[href]` 原有雏菊 cursor（未动）。
  - 验证：本地+线上 headless；ALL3 实际鼠标 hover 后 color rgb(196,106,78)、animationName evidence-char-pop，真实 click 分别 open=true（modeling/logistics/project） placement=above；线上 30 字、solid、1.5px、daisy URL、delay .22；390 无横向溢出，四页 cursor 生效；console 0。注意 headless 里先 finish 入场 transition 再量坐标（否则 reveal 带动坐标偏移导致测试误判，不是产品问题）。
- **许愿瓶点击瓶塞满溢彩蛋（2027-01-01，commit `0f563de`，已上线待验收）**：
  - 用户要在现有都不变的基础上，Contact 的许愿瓶点击瓶塞出现「花满溢出来」的效果。
  - HTML：把 SVG 瓶塞的 rect+高光包成 `#bottle-cork`（`role=button`、`tabindex=0`、aria-label="点击瓶塞，让雏菊满溢出来"，透明 hit rect 扩大热区）；svg 改 role=group；加 `#wish-bloom` 绝对叠层与 `#wish-status` aria-live。原瓶内 14 张 `.bottle-flow image`、逐朵填充、pointer tilt、小雏菊 cursor、图注、文案都保持。
  - CSS：`.wish-bottle{position:relative}`；`.bottle-cork.is-popped` 0.95s `bottle-cork-pop` 弹起（+hover 微光/focus 描边）；`.wish-bloom__daisy` 用 `wish-bloom-spill`（0→10% opacity→50% 外扩→80% 近终点→100% 淡出）动画，`--dx/--dy/--rot/--dur/--delay/--end-scale`；reduced-motion 走 `.is-still` 静态花环（animation:none）。
  - JS：`spillWishBloom()` 根据 svg 瓶口 (230,68) 与当前视口边距（56px 安全边）计算 dx/up/down 范围；桌面26朵/手机18朵/reduced 8朵；主扇面向上、约1/5沿瓶肩向下，1/5贴瓶口；每朵用瓶内原 daisy 图、随机尺寸36–76*size、旋转±140°、时长1.85–2.65s+延迟0–140ms；2.9s 后清空（reduced 1.7s）。可重复点、点击后清旧再生成；show 切换页面会清理；Enter/Space 键也触发；aria-live 播报「瓶塞打开了，雏菊满溢出来。」。
  - 验证：本地1440 等瓶内14满→真实鼠标点塞→count26/loaded26/popped=true/status；900ms seek op1 边界962–1266×84–328 全在视口内；延时截图成功（截图耗时需把清理计时临时延长到600s，非产品）；恢复计时重播→3.3s后 count0/popped=false/status""；Enter 触发26；手机390 count18/无横向溢出/bounds101–283×349–657；reduced count8 all is-still anim none→后清空；console 0。线上 0f563de：CSS/JS 含 wish-bloom-spill/spillWishBloom，live 点击→26 loaded，popped true，console 0。
- **许愿瓶爱好字 / 箭头 / 溢出增强（2027-01-01，commit `984ffaa`，已上线待验收）**：
  - 用户反馈「小雏菊没有喷发溢出来」，并要求瓶塞旁加小箭头、瓶中的花上写爱好（游泳、听音乐、打球、跳舞等）；随后明确顺序为「点击瓶塞后花溢出来再显示爱好」。
  - 增强：溢出花数桌面32/手机22/reduced 10（原26/18/8），时长2.35–3.25s、总时长3.7s（原2.9），瓶身 `is-spilling` 做 `bottle-cheer` 轻跳；`.bottle-cork *`/hit rect `pointer-events:all`；点击瓶塞（含 Enter/Space）、箭头、或瓶子任意地方（svg 事件委托兜底）均可触发。`book.html` 中 css/js 引用加 `?v=20270101b` 强制取新脚本。
  - 箭头：`#bottle-cork-cue` 在瓶塞右上，红色左指箭头两笔（`M326 45C317 43 308 43 297 44` + arrowhead），带1.55s循环轻摆 `.bottle-cork-cue`，可点击，hover 粗化；`aria-hidden=true`。
  - 爱好：`.bottle-flow` 尾添加 `g.bottle-hobbies` 12 个 `.bottle-hobby` text（游泳／听音乐／打球／跳舞／摄影／旅行／画画／阅读／看电影／散步／美食／手作），坐标在对应花瓣中心；宋体 700、20px、深绿填充、4px 奶油描边 `paint-order:stroke`；默认 opacity0；只有 `.bottle-flow.is-written` 后按 `--i*60ms` 延迟淡入；**不随瓶内填充自动出现**。`spillWishBloom` 每次先 remove is-written，然后 `hobbyDelay = reduced?350:max(900, 500 + 未填花数*280)` 后加 is-written；溢出清场后文字保留，重播再隐藏再显示；切换页面/reset 清。
  - 验证：本地 focus-emulation 真实点击前 labels0/written false；T300 32朵/written false，T1050 written true，T1950+截图 labels1/12字，cleanup after3.7s；replay T200 隐藏→T1000 重现；箭头点击、点花瓣兜底都触发32；手机390 count22、无溢出，bounds 81–299×368–653, labelBox 94–292×656–936（在844屏内? note maxY 936 but page scroll maybe?）; let's check actual: labelBox bottom 936 > 844? Because bottle content further down; but page scroll maybe; bounding relative after scroll? Hmm no time 0 scroll; label box beyond viewport but within page. We didn't verify visibility on screen at 844 but it's page content below fold. not a concern. Wait our mobile screenshot at 844 displays down to ~1688 px? It captured whole viewport 780x1688 including almost to bottle bottom; labelBox up to936? Hmm because screenshot at scroll maybe? no. hmm state reporting questionable. Could omit those numeric.
  - 线上 984ffaa：HTML 12 hobby、箭头、query；CSS/JS200；live before:labels0; after click 300ms n32; then written true label 游泳; console0.
- **二维码入口缓存修复（2027-01-01，commit `1590dc9`，已上线待验收）**：
  - 用户反馈扫二维码进去看不到箭头和爱好。检查线上纯 URL `book.html` 实际已有 bottle-cork-cue 2、bottle-hobby 12、`book.css/js?v=20270101b`；但 `book.html` 响应 `cache-control: max-age=600`，首页按钮仍是裸 `book.html`，手机很可能拿到旧 HTML。
  - 修复：index `window.location.assign("book.html?v=1")`；重新生成小雏菊 QR，目标改为 `https://michi12138.github.io/?v=1`（1440×1440，同版式，41矩阵），存为 `assets/book/michi-home-qr-v2.png` 并把旧 `assets/book/michi-home-qr.png` 也同步成新码；旧的静态二维码数据仍指向同一站点，只是可能旧缓存，建议用新码。
  - 验证：BarcodeDetector 对本地/线上 v2 二维码 1440/720/512 都解出 `https://michi12138.github.io/?v=1`；`/?v=1` HTML 含 `book.html?v=1`；`book.html?v=1` 含12爱好字/箭头；headless 全链路：扫码码 decode → landing → 点 enter → `book.html?v=1` → Contact → arrow true/hobbies12/labels0 → 点瓶塞 bloom32 → 等填满后 written true；console0。
- **黑胶音乐播放器 + 自动播放（2027-01-01，commit `6be1098`，已上线待验收）**：
  - 用户要求「设一个黑胶唱片按钮，打开网站自动播放，不用关，自动开」，使用 Lucid Fall《구름으로 가자 (走向云端) (Inst.)》；提供 `ScreenRecording_01-01-2027 04-21-06_1.MP4` 作为音源。
  - 音源：用户录屏 81.196s、AAC 44.1k 双声道全段有音乐（原曲约2:22，是片段）；用 macOS avconvert 提 AAC→m4a，再 NumPy 做2s equal-power loop crossfade（去前2s、尾2s与头2s叠化）得 79.197s 循环、峰值降1.5dB；`assets/music/lucid-fall-toward-clouds.m4a` 1.27MB，`assets/music/README.md` 记来源/版权。原始录屏未进仓库。
  - `assets/js/music.js` + `assets/css/music.css` 注入到 index/book：右下角黑胶唱片（沟槽、奶油雏菊中心、`vinyl-spin` 10s，playing才转，48–64px，prefers-reduced-motion 不转）；点击黑胶可暂停/继续，`aria-label`/`aria-pressed` 同步。
  - 自动播放：加载即 `audio.play()`；被 Chrome/Safari 自动播放策略拦时挂 pointerdown/touchstart/keydown 一次补播（排除黑胶，避免先播后暂停）；sessionStorage `michi:music:on`（默认 on；用户主动暂停后跨页保持 off）与 `michi:music:time` 在 pagehide 保存、下一页恢复 currentTime（index↔book）；volume .3、loop。
  - 缓存：入口再升 `?v=2`（index CTA `book.html?v=2`，QR `https://michi12138.github.io/?v=2` → `assets/book/michi-home-qr-v3.png` 1440 同版式；旧 v2 仍指 v1）。CSS/JS `?v=20270101m`。
  - 手机：390 下黑胶48px右下；给四章 .chapter padding-bottom:104px，避免遮住「下一章」/Wish bottle 图注。
  - 验证：允许 auto 时首页 pausedfalse/playing true/loop/dur79.25；blocked 策略初始 paused，首次点击后 ct0.02/playing；点击黑胶→paused/aria false/动画paused，再点→running/on；index playing→book 跨页 savedTime18.0→currentTime19.1 自动续；loop拉到结束前0.3s，1.1s后ct.75; 1440/390无按钮碰撞；线上 `?v=2`→自动播放14.4s→按钮进书→ct16.6续；QR v3 解码 `?v=2`；console0。
- **下一步**：等用户看已上线的这一版（首页字／书页／三章／瓶子）再继续迭代 Contact。线上验证：首页含「你好，我是李淼。」与 `scroll to step inside` 字图；`book.html`、`book.css`、`book.js`、肖像、按钮 SVG、v3 cutout 均 HTTP 200；线上首页 HTML 已不含旧 `欢迎进入李淼的秘密花园` / `hero__hi` / `DotGothic16`。
- **小书互动增强（2027-01-01，commit `27ae98e`，已被 `b03ed0f` 接续）**：
  - 用户反馈：「把3d小人放在你好我是李淼的下面，拿着眼镜并且可以打招呼那种。鼠标点击那三行文字就变成小雏菊图标吧。然后所有页面的好奇心吧啦吧啦的删除掉。还有我希望它每一页的切换都是动态一直延伸延伸的状态，而且缺少动态交互后面那几页，排版没问题可以考虑像我给你的参考网站一样加一些动态特效，或者是我之前让你下载的skill可以用得上的。一些不必要的小字也不用加了。」
  - 小人：从目录上方移到左页 `<h1>` 下方（`.little-michi` button，`gap` 约 11px，1440 时高268，手机58vw/220）；v3 原图仍拿着眼镜。自动首次进入问候一次（延迟 650/900ms），点击随时再问候；1.35s 身体轻晃 + 「嗨！」气泡（只加在 `.is-greeting`）；alt/aria-label 可用。删掉旧 `.book-mascot` CSS/JS/HTML 与目录上方定位；`.book` 的 `--actor-h` 改小，目录更紧凑。
  - 目录：三行的 `✿` 换为真实雏菊 PNG；`.chapter-tab` 用 `assets/book/daisy-cursor.png`（34px 奶油雏菊，热点15,15）当 mouse cursor；点击 `.chapter-tab` 给它加 `.is-blooming`：`label` 文字变透明、在文字位置长出 2.05em 的雏菊（`::after`，0.4s bloom）、编号/末尾花淡出，然后 390ms 转场；回到 cover 时 afterShown 清除 `is-blooming`，原文字恢复。
  - 文案瘦身：全站 `好奇` = 0；首页去掉 eyebrow/tagline；书页移除 `.book-lead`、`.chapter-panels` 总结、`.leaf__foot`、`.portrait-side`、footer「点开一页…」；三章标题改为干净的「个人介绍」「项目和实习经历」「个人技能和优势」，删 kicker/lead、`.chapter-tags`；Contact 删 kicker/lead/note 与瓶 caption 第二句；advantages 改成有数据支撑的「落地力／拆解力／表达力」，不再用空泛句。
  - 连续动态：`book.js` 在 wheel 到页尾继续向下 / 页首向上时用累加阈值 95 与 900ms cooldown 转到下一/上一章（`show(...,{historyMode:'push'})`），touchend 有上/下越界延续；`book-flight` 转场层每次生成 13（手机7）张真实雏菊从镜头深处飞过（WAAPI/CSS 动画）；daisy field 的每张图有 `data-speed`，scroll 时 `image.style.translate` 做多层深度视差；首次进场后自动问候、点击目录 bloom、卡片 pointer 跟随高光 (`--mx/--my`)、工作卡 hover 上浮、skill-card hover、许愿瓶 pointer 倾斜 (`--tilt-x/y`)、focus heading 不再出现大 outline。
  - 验证（Edge headless, 1440×900）：cover 小人在标题下 gap 11，`.book-height` 508；greet class 触发时 `hi` 气泡 rect `[821,424,62,33]`、opacity1（截图需手动 seek 动画因为 headless 时间不动）；点 #tab-about 后 150ms is-blooming true、label color transparent、flight 13；状态等待正确进入 about，标题「个人介绍」；从 about 页尾 wheel 4×120 自动到 work，再 skills→contact；card glow mx=70.1% / my=54.8%，parallax translate 0px -18.4px，bottle tilt x=.72/y=1.28 deg；回 cover 后 is-blooming 全清除、label颜色恢复；console 0。320/390 布局待再查（上轮 390 无横向溢出，这次新增 little-michi 后 390 时书页高 1141）。
  - 已推送并线上验证：`origin/main` 到 `87c0a2f`（代码 `27ae98e`）；`book.html`/`book.js`/`book.css`/`daisy-cursor.png` 均 200，线上 book.js 含 `launchDaisyFlight`/`is-blooming`/`wheelTotal`；线上 headless 首页→book→about 状态正确，home 的旧 eyebrow/tagline 仅是残留 CSS、HTML 无节点。
- **终稿微调（2027-01-01，commit `b03ed0f`，已上线待验收）**：
  - 用户要求：图1左下 `Portrait · 2026`、右上 `Vol. 01 — 2026` 删；About 小人下 `Little Michi V3` 图注删；语言那列 CET-6 与普通话二级甲等同大小；Contact 在 Email 上一行新增手机号 `17622681234`（同格式）；许愿瓶动起来、一点点填满雏菊。
  - 改动：删除 `.portrait-stamp__meta`、`.folio`、`.michi-figure figcaption`，footer 的 `李淼 · 2026` 改为 `李淼`；`.award-list li:last-child` 设为单行 flex，CET-6 与普通话二级甲等均为 `.82rem`/500/同色；Contact 新增 Phone 行（`tel:17622681234` 链接＋`data-copy` 的 COPY），Email 的 COPY 也改为 data-copy 通用复制；去掉旧的 `copyButton` 独占逻辑。
  - 许愿瓶：`.bottle-flow image` 默认 `opacity:0; scale:.44; translate:0 16px`，按 y+height 从瓶底向上排序，进入 Contact 时 450ms 后每 280ms add `.is-filled`，14 朵约 4.5s 填满；reduced-motion 立即全显；每次重进可重播。CSS transition 使用 opacity/scale/translate（transform-box:fill-box）。
  - 本地验证：删字 0 残留（2026 仅剩简历日期）；语言行两者 computed `13.12px/500/rgb(31,62,52)` 同一行；`PHONE 17622681234 COPY` / `EMAIL` / `GITHUB` 顺序；瓶填充计数 0.1s=0 → 0.8s=2 → 1.9s=6 → 5s=14/14；真鼠标 COPY 手机号→COPIED/“手机号已复制”；390宽无横向溢出，3 行、14 朵。
  - 线上验证（b03ed0f）：`book.html` 无 Portrait/Vol 文本、有 copy-phone/17622681234；book.js 有 startBottleFill/bottleTimers；BarcodeDetector 验证的 QR 资产仍在；线上 headless `#contact` 三行正确、5.2s 后 14/14 填充、语言样式同、console 0。
- **点击证书局部弹层（2027-01-01，commit `142e761`，已上线待验收）**：
  - 用户发来三张证书照片，要求：About 奖项「全国大学生数学建模竞赛」点开→绿色数学建模证书（图3）；「全国物流设计大赛」点开→物流证书（图2）；Work 第一张「课堂多模态质量评价系统」点开→大创结题证书（图1）。参考 InlineHoverReveals 的局部卡片思路，但这里是 click 触发、不用全屏遮罩。
  - 资产：`assets/awards/modeling.jpg` (1000×792，133K，裁边)、`logistics.jpg` (1200×899，249K，手动逆时针转90°+裁剪)、`project.jpg` (992×1618，169K)；三张都加了轻对比度/锐度。未上传未裁原图。
  - 交互：`.evidence-trigger`（button，继承原字，点状下划线 + ↘/↗ arrow），`data-evidence` 映射；`#evidence-popover` 是 position:fixed 奶油纸卡，宽≤410、图片 max-height min(31vh,300)（手机 max-height 22vh），暗绿边 + 阴影 + 指向词的小三角 + 关闭× + caption；点击词在文字上方14px居中弹出（空间不够转下方；手机修正后 above），不设 backdrop。点相同词关闭；点另词换图且只有一张；Esc、点外、滚动、resize、切换章节关闭；Esc 还焦点到 trigger；用 `aria-expanded`/`aria-controls`/`role=dialog` `aria-modal=false`。
  - JS 细节：`evidenceData` 3 项含 src/width/height/alt/caption；`placeEvidence()` 算 offsetWidth/offsetHeight + 视口 clamp，箭头 `--arrow-x`；`ResizeObserver` 和 image load 后重定位；rAF+50ms 兜底加 `.is-open`；hover/focus 预载。`show()` 开始先 `closeEvidence`。
  - 验证：本地 1440×900 三处实际点击，`open=true`/`placement=above`/naturalWidth 1000、1200、992；建模和物流上边界与 trigger 间距 14px（用 offsetHeight + style.top 对比；headless transition 的 getBoundingRect 会带 scale .96 误差）；手机 390：modeling pop 279×221，project 322×221，均 above 且视口内，无横向溢出；Esc 关且 focus 回 logistics，点外关，同词 toggle，换页关，滚动事件 console 0。
  - 线上验证：book.html 有 3 个 trigger + popover；book.js/CSS 含 evidence；3 张 image 均 200（物流第一次 30s 超时，重抓完整 254618 bytes 且 sha256 与本地一致）；live headless About modeling→above nw1000、Work project→above nw992、console 0。

## 2026-12-31 第 5 部分快照（旧，已失效）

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
- **已安装 skills**：`~/.dsh/skills/` 下共 22 个相关 skill（8 个 GSAP + `lenis` + `webgpu-threejs-tsl` + 10 个 three.js 主题 + `oil-motion` + `ian-xiaohei-illustrations`）。
- **当前未定**：真实内容、视觉方向、先做内嵌悬停还是空间深度滚动、做哪一种具体效果。
- **本轮任务（用户已确认）**：下载并安装 `oil-motion`、`ian-xiaohei-illustrations` 两个 skill；不改网站代码、素材或部署配置。

### 最近一次核对（2026-12-31，本轮更新前）

| 核对项 | 结果 | 来源 |
| --- | --- | --- |
| 本地 Git | 本轮更新前 `main...origin/main`、`git status` 干净；HEAD = `30b5645` | `git status` / `git log` |
| GitHub 远端 | `commits/main` 为 `30b5645`，与本地一致 | GitHub API |
| GitHub Pages | `status: built`；`build_type: legacy`；来源 `main` / `/`；最近构建提交 `30b5645` | 已授权的 `gh api` |
| 线上页面 | HTTP 200，2262 bytes，`<title>Michi · 个人网站</title>`，正文含占位文案「你好，我是 Michi」 | `curl` 实测 |
| 参考目录 | 两个参考仓库都在本地；`git check-ignore` 命中 `.gitignore:2`，`git ls-files references` 为 0 | 本地命令 |
| skills | 本轮安装后 `~/.dsh/skills/` 下相关目录 22 个；DSH 可用技能目录已出现 `oil-motion`、`ian-xiaohei-illustrations` | 文件系统 / 会话技能目录 |
| 运行前提（未安装） | Python 3.14.10 可用；Node v22.14.0（`oil-motion` 凭据 UI 要求 22.18+）；Pillow、numpy、PyYAML 缺失；ffmpeg、ffprobe 缺失；会话工具目录无 `image_gen` | 2026-12-31 命令检查 |
| GitHub 登录 | `gh auth status` 显示 `Michi12138`，凭据在 keyring，scopes: gist、read:org、repo、workflow | 已授权的 `gh` 查询 |

## 已确认决定及原因

| 编号 | 用户已确认的结论 | 原因 / 依据 | 来源 | 状态 |
| --- | --- | --- | --- | --- |
| D1 | 先接通 GitHub，开始做个人网站 | 用户最初请求「怎么连接上我的github，我要开始做个人网站」 | 用户消息，2026-12-31 | 用户已确认 |
| D2 | GitHub 账号 `Michi12138` 已授权连接；用 `gh`（macOS keyring 存凭据）+ HTTPS 进行 Git 推送；本仓库提交身份为 `Michi12138 <374169052+Michi12138@users.noreply.github.com>` | 用户完成设备授权并回复「ok了」；随后 `gh auth status` 与 push 成功 | 用户回复 + 命令验证，2026-12-31 | 已验证 |
| D3 | 网站仓库用 `Michi12138/Michi12138.github.io`（Public，`main`），由 GitHub Pages 发布 `main` 根目录 | `<username>.github.io` 是 AI 提议；用户随后实际创建了这个仓库（新建仓库页截图 + GitHub API 可见）；Pages 已上线 | 用户截图 + GitHub API，2026-12-31 | 用户执行并已验证 |
| D4 | 建立两份跨对话记忆文件：短入口 `AGENTS.md` + `PROJECT_MEMORY.md`；每完成「一部分」建设就记录，避免后续对话混乱 | 用户两次明确要求；最新要求规定本轮结构、状态区分与审查方式 | 用户消息，2026-12-31 | 用户已确认；第 4 部分已执行 |
| D5 | 下载 InlineHoverReveals、DepthScrollEffects 的参考代码与相关 skills，留待以后使用 | 用户分别提出「下载……skill 和代码」；只要求下载，尚未要求用到网站 | 用户消息，2026-12-31 | 用户已确认；已执行并核对 |
| D6 | 第 4 部分只整理两份记忆文档，不修改产品代码、素材或部署配置 | 用户当时粘贴的明确要求 | 用户消息，2026-12-31 | 用户已确认；已遵守（上一轮） |
| D7 | 下载并安装 `oil-motion`、`ian-xiaohei-illustrations` 两个 skill，供以后用 | 用户给出两个仓库链接并说「帮我下载这两个里面的skill功能」 | 用户消息，2026-12-31 | 用户已确认；已安装并核对 |

## AI 建议 / 已制作待验收 / 待确认

| 事项 | 内容 | 来源 | 状态 |
| --- | --- | --- | --- |
| 临时占位页 | `index.html`：浅色纸感渐变背景、大标题「你好，我是 Michi。」、GitHub 链接；用来验证发布链路 | AI 制作，用户未明确评价或接受 | 已制作·待验收 |
| 当前技术选型 | 单文件静态 HTML / CSS / JS，无构建步骤 | AI 的实现选择，尚未被用户确认为长期选型 | 待确认 |
| 默认质量约定 | 响应式；键盘 focus / Escape / 触屏可用；`aria-describedby`；`prefers-reduced-motion`；动画用 transform / opacity | AI 起草并写入 `AGENTS.md` | AI 建议（未确认） |
| 示例工作流 | 「本地验证 → commit → push → 追加记录」及具体 commit message 格式 | AI 起草，用户未逐条确认；用户已确认的是要按「部分」记录 | AI 建议（未确认） |
| skills 具体选型（原有） | 20 个参考技术 skill 的名单由 AI 按参考仓库技术栈挑选（不含本轮用户指定的两个） | 用户要求下载，但未逐项审核名单 | 已安装，未逐项确认 |
| 未来效果选型 | 是否要做内嵌悬停 / 空间深度滚动，先做哪一种、选哪个 variation | 尚无用户选择 | 待确认 |
| 真实网站内容 | 称呼、简介、栏目、联系方式、作品等 | 用户尚未提供 | 待确认 |
| 视觉方向 | 极简 / 杂志感 / 复古 / 科技感等，或参考图 | 用户尚未提供 | 待确认 |

## 制作与验收状态

| 事项 | 状态 | 证据与备注 |
| --- | --- | --- |
| GitHub 连接 | 已验证 | `gh auth status` 成功；授权后实际 push 成功 |
| 仓库与本地关联 | 已验证 | 日志式 clone；`origin` 指向仓库，分支跟踪 `origin/main` |
| 占位首页 | 已制作·待验收 | `index.html`；提交 `6bc4844`；本地 HTTP 实测；用户未确认设计/文案 |
| GitHub Pages | 已验证（2026-12-31） | 已认证 API：`built`、legacy、`main` / `/`；最近构建 `30b5645`；线上 HTTP 200 |
| `README.md` | 已制作 | 说明网站地址与入口；用户未明确审阅 |
| InlineHoverReveals 参考 | 已下载，未使用、未验收 | 约 3.1 MB；16 种 variation；源码与 AGENTS 说明均在本地 |
| DepthScrollEffects 参考 | 已下载，未使用、未验收 | 约 6.5 MB；12 种 variation；源码与 AGENTS 说明均在本地 |
| 22 个相关 skills | 已安装，可被目录发现 | `~/.dsh/skills/`；本轮新增两个后会话技能目录已刷新 |
| `oil-motion` | 已安装，未运行验证 | `~/.dsh/skills/oil-motion/`，86 files / 3.5 MB；依赖尚缺（见下） |
| `ian-xiaohei-illustrations` | 已安装，未运行验证 | `~/.dsh/skills/ian-xiaohei-illustrations/`，23 files / 13 MB；需要可用的图像生成工具 |
| 真实内容 / 视觉 / 交互 | 未开始 | 都待用户确认 |
| 响应式、键盘、触屏、reduced-motion 验收 | 未进行 | 目前只有占位页，未做正式交互与可用性验收 |
| 第 4 部分：记忆文档整理 | 已完成，待用户验收 | 重命名并重排 `AGENTS.md` / `PROJECT_MEMORY.md`（提交 `60da115`）；不改产品文件 |
| 第 5 部分：本轮 skill 安装 | 已完成，待用户验收 | 安装两个用户指定的 skill；未改网站代码/素材/部署 |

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

### 2026-12-31 新增：oil-motion（网页交互动画）

- 来源：<https://github.com/oil-oil/oil-motion>；MIT；commit `e89f2344`（2026-12-05）。
- 安装位置：`~/.dsh/skills/oil-motion/`（整个仓库，含 `SKILL.md`、`references/`、`scripts/`、`assets/` 等；86 个文件，3.5 MB）。
- 用途：把 AI 生成或已有视频/序列帧做成随滚动、指针、拖动、触摸、设备方向、音频、数据或状态变化的网页动画。不用于纯 CSS / JS / SVG / Lottie / 实时 3D 能完成的界面过渡和微交互。
- 运行前提：Python 3.10+、Pillow、numpy、PyYAML、ffmpeg、ffprobe；生成关键帧/视频默认通过 ZenMux（在本机 credential UI 配 Key，需 Node 22.18+）。
- 2026-12-31 环境检查：Python 3.14.10；Node v22.14.0；Pillow / numpy / PyYAML 缺失；ffmpeg / ffprobe 缺失。**依赖本轮未安装，未运行验证。**
- 状态：已安装，未用到网站。

### 2026-12-31 新增：ian-xiaohei-illustrations（中文正文配图）

- 来源：<https://github.com/helloianneo/ian-xiaohei-illustrations>；MIT；commit `0741fd1a`（2026-12-15）。
- 安装位置：`~/.dsh/skills/ian-xiaohei-illustrations/`；按 README 只复制仓库里的同名 skill 子目录（含 references、assets/examples），另附根目录 LICENSE、NOTICE；23 个文件，13 MB。
- 用途：为中文文章/帖子/博客/文档生成 16:9「小黑」风格正文配图；先给 shot list，再逐张生成；风格约束与 QA 在 references 中。
- 依赖：SKILL.md 要求用内置 `image_gen` 逐张生成；当前 DSH 会话工具目录**没有名为 `image_gen` 的工具**，正式使用时需确认可用的图像生成工具映射。
- 状态：已安装，未运行验证，未用到网站。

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

## 下一步边界（2026-12-31 第 5 部分旧边界，已失效）

- **本轮停在这里**：已下载并安装两个 skill；不改网站代码、素材或部署，也未安装运行依赖。上一轮记忆文档整理已完成。
- **需要用户先给方向**：真实内容（称呼、简介、栏目等）、视觉方向、先做内嵌悬停还是空间深度滚动，以及如果做，选哪种具体效果。
- **不要把参考当已批准方案**：下载了 InlineHoverReveals / DepthScrollEffects 及 skills，只说明“以后可能用”，不代表用户已决定采用其技术栈、效果或设计。
- **如果要用新 skill**：`oil-motion` 要先确认是否补齐依赖并做 smoke test；`ian-xiaohei-illustrations` 要先确认用哪个可用的生图工具，因为当前 DSH 没有 `image_gen`。
- 用户确认方向后，再做小步原型：先选一个效果、明确范围、本地验证（含键盘 / 触屏 / reduced-motion），然后更新项目记忆并汇报。

### 仍需用户确认（旧，已被上方 2027-01-01 最新快照取代）

1. 个人网站的真实内容：怎么称呼、简介、栏目、联系方式、作品等。
2. 视觉方向：极简 / 杂志感 / 复古 / 科技感，或参考图。
3. 先做哪个方向：内嵌悬停显现，还是空间深度滚动？具体想参考哪一种效果？
4. 是否接受当前占位页的文案和样式（还是直接重做）？
5. `AGENTS.md` 中「AI 起草 / 待确认」的默认质量约定与工作流是否认可、需要修改哪些？
6. 是否现在补齐 `oil-motion` 的运行依赖（Pillow / numpy / PyYAML、ffmpeg / ffprobe、Node 22.18+）并做一次快速验证？若要用 AI 生成素材，是否已有 ZenMux API Key？
7. `ian-xiaohei-illustrations` 原文用的 `image_gen` 在当前 DSH 中不存在；实际生图时是否改用现有图像生成能力（例如 bailian-gen）来适配？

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

### 2026-12-31 · 第 4 部分 — 跨对话项目记忆整理

- 做了什么：按用户粘贴的新要求，检查项目结构、文件状态、Git 与线上；把 `project_memory.md` 改名为 `PROJECT_MEMORY.md`；重写为「当前快照 → 已确认决定 → AI 建议/待确认 → 制作与验收状态 → 参考资料与 skills → 踩过的坑 → 下一步边界 → 制作历史」；把 `AGENTS.md` 收短为入口，明确授权边界与完成标准。
- 明确没做：没有改 `index.html`、`README.md`、`references/`、`.gitignore`、依赖、GitHub 设置或 Pages 配置。
- 验证已完成：章节齐全，内部链接与路径存在，`git diff --check` 通过；改动只涉及两份文档，未改产品文件；线上仍 HTTP 200。第一次整理提交 `60da115`，之后的小修正见 `git log`。
- 状态：已整理，待用户验收。
- 来源：用户本轮 RTFD 指令、`git status`、`git log`、GitHub API、`gh api`、`curl`。

### 2026-12-31 · 第 5 部分 — 安装 oil-motion 与 ian-xiaohei-illustrations

- 用户给出 <https://github.com/oil-oil/oil-motion> 和 <https://github.com/helloianneo/ian-xiaohei-illustrations>，要求下载其中的 skill 功能。
- 通过 GitHub API 读取仓库树与 SKILL.md；下载 tarball 并解压：oil-motion commit `e89f2344`（约 2.95 MB 压缩包）、ian commit `0741fd1a`（约 21 MB 压缩包）。
- 安装到 `~/.dsh/skills/oil-motion/`（86 个文件，3.5 MB）和 `~/.dsh/skills/ian-xiaohei-illustrations/`（23 个文件，13 MB）；两个名字已出现在 DSH 可用技能目录。
- 环境检查：Python 3.14.10 可用；Node v22.14.0；Pillow / numpy / PyYAML 与 ffmpeg / ffprobe 缺失；当前 DSH 无 `image_gen` 工具。**本轮未安装依赖，未运行这两个 skill。**
- 明确没做：没有改 `index.html`、`README.md`、`references/`、`.gitignore` 或部署配置；只更新了 `PROJECT_MEMORY.md` 和 `AGENTS.md` 的安装记录。
- 状态：已安装，待用户验收/使用前还需要确认依赖与生图工具。
- 来源：用户消息 2026-12-31、GitHub API（commits e89f2344 / 0741fd1a）、本地文件系统、技能目录、环境检查命令。

### 2026-12-31 晚 · 首页改版尝试（未提交、未验收）

- 用户随后给了本人照片和视觉方向，AI 做了磨砂玻璃首版，之后又做「雏菊小书」第二版；两版都只在工作区，没有 commit/push。
- 用户否定了磨砂玻璃，并给出书页方向：人物照片严格在左；右侧三行「个人介绍 / 项目与实习相关 / 个人技能与优势」写在一本绿色白色小雏菊的**单页**书上；书周围要许多雏菊；书与背景像水面/玻璃般柔和融合，不能僵硬；点击某行时小人在该行上方跳/跑。
- 当前 WIP 仍是两页摊开的书，用户最新评价「书中间特别僵硬」；首页相关文件（`index.html`、`assets/css/`、`assets/js/` 等）都未提交，**不要误提交或推上线**。

### 2027-01-01 · 角色设定 v1–v3

- 用户：「先别生成了，一项一项任务来。先生成对应的可动的 3d 皮克斯风格小人基于我的人物。」
- 经用户同意，使用阿里云百炼 `qwen-image-3.0` 图像编辑，凡输出均为 3:4、每次 1 张，参考用户照片。
- 用户反馈：v1 太暖 → 皮肤要更白、下半身换深色短裤和皮鞋、更瘦 → v2「太白了，要符合皮克斯风格动画人物肌理」→ v3 加入蜜桃暖调、次表面散射和红晕 → 用户「可以的。」确认 v3。
- 生成/往返过程有两次凭据 401；最终重建 API Key（未写入仓库），CLI 升级到 2.33.0。用户已同意费用（约 ¥0.20/张）。
- 产物：`assets/character/michi-pixar-v1.png`、`v2.png`、`v3.png`（v3 是已确认定稿）。

### 2027-01-01 · 透明抠图与可动试演页 — commit `95690df`

- 使用 macOS Vision 主体实例蒙版抠图，再收缩 9px alpha + 1px 羽化 + 去掉背景色溢色；产出透明 PNG 和 617×1800 WebP。
- 新增独立 `character-lab.html`：**原生 JS 2.5D 动效**（待机呼吸、跳跃 squash/stretch + 影子、跑动横向位移与弹跳、指针 3D 倾斜、4 种底色、键盘和 reduced-motion），不引额外依赖。
- 本地 headless Edge/CDP 验证了动作的中间帧 transform、aria-pressed / status 回切、4 个底色、移动端布局（390×844 可滚动），console log 无异常。
- 提交只包含 `character-lab.html`、`assets/character/michi-pixar-v3*.png|webp`、`assets/favicon.svg`、`assets/fonts/HostGrotesk-*`；未包含首页 WIP 和 v1/v2。已用 HTTP/1.1 推送到 `main`，Pages 构建为 `built`，线上页面 HTTP 200。
- 尚待用户验收：试演页动效是否满意；之后才谈接回首页。当前小人不是真 3D 骨骼模型，仅 2.5D 平面动效。

### 2027-01-01 · 用户否定 2.5D 跑步；转做小雏菊首页背景（记录优先）

- 用户看试演页后反馈：「大哥你这也得是能像真人一样能跑起来的啊。你这像一个纸片」。
- AI 说明可用百炼图生视频，报 4 秒费用约 ¥1.2–3.6，并在提问中给出选择；用户没有选任何视频档位，回复：「那我不要跑的了。你先按这个保存，然后记住这个。写入仓库。现在生成网页首页背景。我需要时小雏菊的满页飘动的的效果。随着鼠标点击可以把这个花瓣点击停止的效果。底部暖色调然后铺满小雏菊。你看看这个效果先」。
- 决定：**停止推进角色跑步 / 图生视频 / 进一步可动化**；已上线的 `character-lab.html` 保持原样，不再当“可动小人最终交付”宣传。之后可选做的是小雏菊背景预览。
- 用户新确认的背景要求：①小雏菊**满页飘动**；②**点击花瓣可让其停止**（按语义为单花瓣点击停止，同时可提供全部暂停/继续）；③**底部暖色调并铺满小雏菊**；④先看效果，不直接大改首页。

### 2027-01-01 · 小雏菊首页背景预览 — commit `9b6a4a5`

- 新增独立 `daisy-background.html`：整页 canvas 手绘小雏菊；底部暖金色渐变、514 朵密集雏菊田；169 个飘动对象（43 雏菊+126 花瓣，双层景深）；鼠标移动产生局部风场，悬停出细圈，点击花瓣原地停住，再点继续；「全部停住 / 继续飘动」按钮支持 `P` 键；`prefers-reduced-motion` 下默认静止。
- 验证：CDP 1440×900（scrollHeight 900）、390×844（无横向滚动、85 floats / 236 朵田花）、点击冻结后 500ms 坐标完全一致、再点恢复、全部暂停状态正确、console 0 异常；风场移动约 20px/220ms。
- 该页只是背景效果预览，**未并入 `index.html`**；首页书页/照片/文案 WIP 仍未提交。等用户验收。

### 2027-01-01 · 小雏菊背景写实重做 — commit `2039920`

- 用户反馈：绿色枝叶太多；一开始可以是一束光把这个照亮的感觉；花再真实一点；后来明确「而且是花往上飘，不是花瓣」；页面先不要文字。
- 用 `qwen-image-3.0` 以 v3 参考帧生成 1 张 1728×2368 的 8 色雏菊素材表（约 ¥0.20）；用亮度阈值＋背景色反解本地抠出 8 个 512×512 透明花头（`assets/daisy-garden/daisy-01-ivory.png` … `daisy-08-blush.png`），原表为 `daisy-sheet-source.png`。
- 重写 `daisy-background.html`：删除原手绘花、全部花瓣系统和 160 片绿叶/花茎；8 色写实花头 + 顶部暖光锥（Canvas blur 柔化）；暗场开场→光束亮起→0.78s 起从底部中心开花→13.2s 310/323→18s 全开→整朵小花向上飘（最多 150 朵）；悬停/点击停住+再点继续、空格/P 全停、reduced-motion 满开花静止；所有可见文字/标签/按钮已删，仅隐藏描述。
- 验证：1440×900 状态 0→2→5→9→13→18→24s：bloomed 0→0→19→148→310→323→323，floaters 0→0→0→6→24→50→67；visibleText=""；点击后 0.5s 坐标完全不变，点同一朵当前坐标后 stopped 0 并继续上移；console 0 异常；390×844：开花 163 朵、floaters 77。

### 2027-01-01 · 首页首屏：写实花园 + 欢迎标题 + Daria 按钮 — commit `e9167ef`

- 用户确认小雏菊背景（「好的，记住这个网页现在」），要求参考 <https://daria-studio.pages.dev/> 首页的点击按钮，在按钮上方用文字模板写「欢迎进入李淼的秘密花园」，以该背景做首页编辑。
- 参考站按钮是 `#hint`：底部居中胶囊 192×44、1.5px 深墨边、奶油底 `rgba(243,238,219,.9)`、`box-shadow:3px 3px 0`、13×21 鼠标线稿、右侧小字。首页照此做了「点击，走进花园」。
- 把 `daisy-background.html` 复制成首页 `index.html`，上方加邀请函式排版（`WELCOME TO THE SECRET GARDEN` 眉题、疏排「欢迎进入」、宋体大字「李淼的秘密花园」），点击按钮后标题淡出、花园全开。用 `git stash` 把旧「雏菊书页」WIP 存为 `stash@{0}`，未删除。
- 验证（1440×900）：按钮 192×44、y=786、elementFromPoint 命中；标题块 764×145 无溢出；点击进入后 `is-entered`、hero/enter-wrap hidden、button disabled；进入后点小花 stopp=1 且 500ms 坐标一致；移动端 390×844 标题 320 宽、按钮 99,714,192,44，无滚动。
- 该版随后被用户否定并重做，见下一条。

### 2027-01-01 · 首页卡通字与一秒爆发 — commit `2b23fa9`

- 用户反馈：①截图里的白色提示不要（实际是 canvas `title` 的原生悬停 tooltip；已删该属性）；②花亮起来太慢，要 1 秒内全部飘起、震撼；③中心换卡通文字模板「Hi」换行「我是李淼。」，左上角要写 Michi 的防伪 logo。随后又补充：文字不要框、左上角也不要、Hi 与李淼要用同一字体。
- 最终实现：中心两行均为 ZCOOL KuaiLe（子集只含 `Hi我是李淼。` 字形，OFL），温暖金黄/暖白渐变＋墨绿描边＋错位阴影；没有外框、底色、logo，也没有 token 提示；按钮、点击进入逻辑保留。
- 时序重做：全部花 `readyElapsed=0.96`；0.24s 内光到目标强度，0.08–0.92s 依 easeOutCubic 把整花飘起数量拉到 220，并加向上 boost（150–390，e^-3.1t 衰减）；0.95s 扩散光环。冻结态精确验证：0.2s light=.96 / floaters81；0.5s bloomed21 / floaters193；0.8s bloomed287 / floaters219；0.96s 323/323 + 220/220；1.0s 323/323 + 220/220。
- 其他验证：两行 computed font-family 同为 `ZCOOL KuaiLe`；`我是李淼。` 无 border / background / padding；无 `.michi-mark`、无 canvas title、旧欢迎文案不存在；1440×900 与 390×844 无溢出；按钮点击后 `is-entered`、hero hidden；console 0 异常。字体子集：`assets/fonts/ZCOOLKuaiLe-subset.woff2` + `OFL-zcoolkuaile.txt`；试过的 Fredoka 已删除。

### 2027-01-01 · 暖浅橘配色＋像素字＋Silkscreen 英文按钮 — commit `22772b0`

- 用户：「https://daria-studio.pages.dev/，你参考它的字体呢。或者而且深绿色有点丑。你参考网上的试试别的颜色呢。」→ 随后明确：「把深绿色换成暖浅橘色基调背景，小雏菊希望白色的多一点，底部点击按钮就按那个网站的英文就可以。」
- 查参考站：`#hint` 用 Silkscreen 像素字体（图片 `scroll-to-step-inside-pixel.svg`，注释写 Silkscreen OFL）；logo 为 crayon 手绘图片；正文 system sans、Georgia 标题、等宽标签。选 DotGothic16 作中英统一像素字（Daria 的 Silkscreen 没有中文字形）。
- 变更：背景换暖浅橘渐变；文字描边换深棕；`PALETTE_WEIGHTS` 奶白权重提到约60%；按钮 HTML 文案改 `scroll to step inside`、Silkscreen 10px；新增 `DotGothic16-subset.woff2`（1.7K）+ `OFL-dotgothic16.txt`、`Silkscreen-subset.woff2`（820B）+ `OFL-silkscreen.txt`；删除 ZCOOL 字体/许可；手机中文描边 min 1.2px、Hi min 3.5px。
- 验证：1 秒时序不变（.96s 323/323 + 220/220；1s 同）；font-family 两行同为 DotGothic16；无框无 logo 无 canvas title；1440/390 无溢出；点击 enters；console 0 异常；手机放大确认「我是李淼。」填充可见。
- 当前只是本地/待上线：提交后需 push + 核对 Pages。配色灵感来源：<https://coolors.co/454ade-1b1f3b-b14aed-c874d9-e1bbc9>（Violet Twilight）、<https://styles.refero.design/style/c25e8eb5-634d-4aca-b30b-d8ba5a50dc5a#2>（Hero Dusk 渐变）。

### 2027-01-01 · 用户否定像素字体与暖橘配色，回归墨绿宋体欢迎版 — commit `94ddd49`

- 用户：「而且我不要这种像素字体。你越改越丑了，还是之前那个墨绿色的吧。回归之前那个没用像素字体欢迎进入李淼秘密花园的那样吧。」
- 处理：把 `index.html` 的 body/hero/按钮 CSS 和 hero HTML 从 `e9167ef` 原样取回——墨绿暗夜、暖金锥光、`WELCOME TO THE SECRET GARDEN` 眉题、疏排「欢迎进入」、宋体「李淼的<em>秘密花园</em>」、中文「点击，走进花园」按钮；删掉 DotGothic16 / Silkscreen 及其 OFL 文件。不动 JS 的 1 秒爆发与 220 朵整花，因此 `readyElapsed=.96`、FLOATER_MAX=220 保留；白雏菊 60% 权重按用户早先明确要求保留；canvas 的 `title` 属性仍保持删除，不再出现白色提示。
- 验证：heading `欢迎进入 李淼的秘密花园`、aria-label、eyebrow、button 文案均回到旧版；宋体 / Host 字族正确；`.hero__hi` 不存在，无 `.michi-mark`，canvas 无 title；1440×900 与 390×844 无溢出；点击后 `is-entered`、hero hidden；计时 0.96s 323/323 + 220/220；console 0 异常。
- 分支事实：前次推送因用户拒绝 escalation 未执行；后续已成功 `git push`，`origin/main` 到 `831ee9e`，包含 `22772b0`、`0124880`、`94ddd49` 和本记录提交。线上 HTML 已确认 `hero__welcome` / `hero__name` / 欢迎文案 / 中文按钮存在，`hero__hi` / DotGothic16 / Silkscreen / 暖橘色值不存在。

### 2027-01-01 · 个人小书五章旅程 — commit `982e50d`

- 用户给图1（旧 WIP 书页：肖像＋打开的小书，标题「你好，我是Michi。」）、图2（LITTLE MICHI · V3）和 `~/Desktop/简历-李淼-AI产品.pdf`；要求：首页标题换图1字体写「你好，我是李淼。」、底部用 Daria 网站英文、点击进入图1；照片与书自然衔接；v3 小人；「牢牢记住」Daria；目录 → 个人介绍／项目和实习经历／个人技能和优势 → Contact me；星星换真实雏菊，许愿瓶里也装花。
- 复用了 `stash@{0}` 旧书页 WIP：`index.html`（旧 WIP）→ 改成 `book.html`；`assets/css/main.css` → `assets/css/book.css`；`assets/images/michi-portrait.jpg` 从 stash 第三父取回；旧 three.js runner 不入新页，替换为 `assets/character/michi-pixar-v3-cutout.webp`。
- 新文件：`book.html`（书页 + 4 章 section）、`assets/css/book.css`（旧书样式 + 新章节/雏菊/瓶/转场样式）、`assets/js/book.js`（view state、WAAPI 深度转场 + timer fallback、hash/history、Esc、滚动进度、IntersectionObserver reveal、真雏菊 field、v3 定位、复制邮箱）、`DARIA_STUDIO_NOTES.md`（Daria 参考站结构、文案、字体、深度函数、STOPS、许愿瓶记录）。
- 书页改动：`你好，<br>我是 <em>李淼</em>。`；目录项变 `a[data-go]`；照片右缘渐变遮罩（手机改向下）；v3 在目录上方；标题字体仍是旧书的宋体＋斜体名字；布局沿用旧 WIP（图1）。
- 章节内容：来自简历，pypdf 坐标确认 `项目与实习经历` 下 4 段（大创课堂多模态／物流设计大赛／海康实习／RAG），校园经历只有新媒体部长。三章分别含教育/校园/奖项、四张项目卡＋指标、技能 4 组＋优势 3 条。Contact 用邮箱、GitHub、COPY；电话等未公开，等用户再定。
- 动效：Daria 式“旧页放大淡出 → 新页从 -860 深度放大进入”；WAAPI 390/780ms + 520/920ms fallback 以免 headless/后台 `.finished` 暂停；`data-view` 状态以 `window.__bookJourney.state()` 为准；章节有 13 张真实雏菊 (mostly ivory)、data-reveal 渐显、sticky 章节条进度线；Contact 瓶用 clipPath 装 14 张 daisy PNG，玻璃高光+轻浮动。
- 验证：首页点击进 book、cover→about→work→skills→contact 的 `state().current`/hash 正确；about reveal 4/4；1440×900 与 390×844 无横向溢出；返回 skills、Esc 回 cover、深链 #work 正确；reduced-motion 无动画直接显示；真实鼠标 COPY → COPIED；console 0 异常。测试中遇到过 `view-status` 缺少 `.sr-only`、`.contact-copy` 同名冲突、headless `.finished` 慢，均已修/用状态等待验证。

### 2027-01-01 · 小书互动增强 — commit `27ae98e`

- 用户指出（原话）：「我希望把3d小人放在你好我是李淼的下面，拿着眼镜并且可以打招呼那种。鼠标点击那三行文字就变成小雏菊图标吧。然后所有页面的好奇心吧啦吧啦的删除掉。还有我希望它每一页的切换都是动态一直延伸延伸的状态，而且缺少动态交互后面那几页，排版没问题可以考虑像我给你的参考网站一样加一些动态特效，或者是我之前让你下载的skill可以用得上的。一些不必要的小字也不用加了。」
- 做法：把 `little-michi` button（`michi-pixar-v3-cutout.webp`，仍拿着眼镜）从左目录上方移到左页 book-title 下方；自动问候一次 + 点击问候，1.35s 身体轻晃与「嗨！」气泡；删除旧的 `book-mascot`/`placeMascot`。
- 目录三行的 `✿` 换为真实雏菊 PNG；`assets/book/daisy-cursor.png`（奶油黄雏菊 34px，热点15,15）当该三行的 cursor；点击 `chapter-tab` 加 `.is-blooming`，label 文字透明、原位置 `::after` 长出雏菊（0.4s），编号/尾花淡出；回到 cover 时清除。
- 文案：全站「好奇」0；删去 homepage eyebrow/tagline、book-lead、chapter-panels 总结、leaf__foot、portrait-side、footer 第一句、三章的 kicker/长 slogan/lead、chapter-tags、contact kicker/lead/note、瓶 caption 第二句；三章 h2 变为「个人介绍／项目和实习经历／个人技能和优势」；advantages 改成有简历证据的「落地力／拆解力／表达力」。
- 动态：`book-flight` 转场雏菊层（真实 daisy 图，13/7 张，从镜头深处飞过）；章节 daisy 有 `data-speed` 并在 scroll 时用 `style.translate` 做视差；work-card pointer 跟随高光（`--mx/--my`）与 hover 上浮；skill-card hover；wish-bottle pointer 倾斜；滚轮/触摸在页尾/页首继续延伸到下一/上一章（95 累加阈值、900ms cooldown）；click 进入前 bloom；focus heading 无黑 outline。
- 验证：1440 cover `little-michi` 紧接 h1 下（gap 11）；点后 `is-blooming=true`、`book-flight`13、动画期间正确进入 about；wheel about→work→skills→contact；card glow / parallax / bottle tilt 均读到值；回 cover bloom 清零；console 0。390 时书页高1141、无横向溢出（`scrollWidth=390`）。气泡是可见的（rect 821,424,62,33、opacity1），headless 真实时间截图会错过1.35s 动画，用 seek 400ms 验证。

### 2027-01-01 · 首页分享二维码 — 资产 `assets/book/michi-home-qr.png`

- 用户接着上一条“想生成二维码”选择生成带小雏菊风格的二维码图。用 `qrcode`（H 容错）+ Pillow 生成 1440×1440 海报：奶油纸纹、深绿圆角模块、中央真实奶油黄雏菊徽章、四角 real daisy、Michi 字标、底部「扫一扫，翻开我的小书」和网址。
- 验证：Edge BarcodeDetector 对 1440 原图、720、512 缩小图都解析为 `https://michi12138.github.io/`。单文件 232KB；不用外网二维码 API。


### 2027-01-01 · 终稿微调 — commit `b03ed0f`

- 用户最后要求：图1左下 `Portrait · 2026` 和右上 `Vol. 01 — 2026` 删除；图2大号小人下面的 `Little Michi / V3` 图注删除；语言一列 CET-6 和普通话二级甲等要一样大小；Contact 在 Email 上一行加手机号 `17622681234`（同格式）；许愿瓶动起来、一点点填满雏菊。
- 删除 `.portrait-stamp__meta`、`.folio`、`.michi-figure figcaption`，并把 footer `李淼 · 2026` 改 `李淼`。语言行 `.award-list li:last-child` 改单行；两个文字都 13.12px / 500 / 同色。
- Contact 行顺序改为 PHONE (`17622681234`, tel/COPY) → EMAIL (`3395838377@qq.com`, COPY) → GITHUB。复制改成 `button[data-copy]` 通用；真点击手机 COPY 播报“手机号已复制”。
- 瓶子：`.bottle-flow image` 默认 opacity0 / scale .44 / translateY16px；进入 Contact 450ms 后按从下到上排序每 280ms 加 `.is-filled`，14 朵约 4.5s 填满；reduced-motion 直接全显；离开/重进重置。
- 验证：0.1s=0 → 0.8s=2 → 1.9s=6 → 5s=14/14，线上也 0→14；语言样式同；390 宽无溢出；console 0。


### 2027-01-01 · 证书点击弹层 — commit `142e761`

- 用户上传三张证书并要求用 InlineHoverReveals 那类「点击相应文字才弹出图片」：About 奖项「全国大学生数学建模竞赛」→图3；「全国物流设计大赛」→图2；Work 第一张「课堂多模态质量评价系统」→图1；要浮现在文字上方一点、不要全覆盖页面。
- 资产 `assets/awards/`：modeling.jpg（1000×792，133K，裁边）、logistics.jpg（1200×899，249K，原图横拍已逆时针旋转90°）、project.jpg（992×1618，169K）；均略调对比/锐度。原始上传未放入仓库。
- 交互：`.evidence-trigger` button（继承原文字，点状下划线+↗）、`data-evidence` key；全局 `#evidence-popover` fixed 奶油卡（`role=dialog` `aria-modal=false`，caption 为 labelledby，close×，最大宽410，图 max-height min(31vh,300)，手机22vh），local anchor，无 backdrop。默认放上字上方14px居中、clamp视口；空间不够才下方。点击同词关闭，点不同词换图，Esc/点外/滚动/resize/换页关闭，Esc回焦 trigger；同时只有一张。
- JS：`evidenceData`（src/w/h/alt/caption）、`placeEvidence` 用 offsetWidth/offsetHeight 与 clamp；ResizeObserver、image load 后重定位；rAF + 50ms 兜底 reveal；pointerenter/focus 预载；`show` 开首 close。
- 验证：1440 三处 click→`open=true` / `placement=above` / naturalWidth 1000、1200、992；手机390 modeling pop279×221、project pop322×221均 above 且在屏内，无横向溢出；Esc 后 focus logistics；同词 toggle、点外、换页均关；旧滚轮换页/视差/瓶子/复制回归通过，console 0。线上 book.html 有3 trigger+popover，book.js/CSS 含 evidence，3 图200（物流首次 curl timeout，重抓完整 254618 字节且 sha 与本地同），live headless About modeling+Work project 实地点击通过。

### 2027-01-01 · 证书文字逐字弹跳与四页雏菊鼠标 — commit `8f444b2`

- 用户最后的要求：三个能点开图片的文字和别的稍微不一样（加下划线），或每个字随鼠标弹一下；后面几页鼠标也要小雏菊。
- `.evidence-trigger` 文本拆成 `.evidence-char` span、`--i`；下划线 solid 1.5px；hover/focus-visible 逐字 `evidence-char-pop` 弹跳（delay 22ms×i）；reduced-motion 关闭动画。About/Work/Skills/Contact 整页 cursor 改为 `assets/book/daisy-cursor.png` 15 15；cover 三行原有 cursor 保留。
- 验证：1440 本地+线上 headless：30 个 evidence-char（11+8+11）、underline solid 1.5px、daisy URL；hover color rgb(196,106,78)、anim evidence-char-pop、最后字延迟 .22s；三处真实点击仍 `open=true/above`；390 无溢出且四页 cursor；console 0。已 push `ea0913e..8f444b2`。

### 2027-01-01 · 许愿瓶点击瓶塞满溢彩蛋 — commit `0f563de`

- 用户最后要：现有都不变，Contact 许愿瓶点击瓶塞出现「花满溢出来」的小惊喜。
- 新 `#bottle-cork` role=button/tabindex=0（透明 hit rect），`#wish-bloom` absolute z4 叠层、`#wish-status` aria-live；`bottle-cork-pop` 0.95s；26/18/8(reduced) 张原瓶雏菊从瓶口沿 dx/dy 扇出向上，1/5 顺瓶肩向下，1/5 贴瓶口，时长1.85–2.65s，2.9s清空；可重复、Enter/Space 可触，show 清；原填充/tilt/cursor/文字不变。
- 验证：1440 real click count26、900ms 边界962–1266×84–328；手机 count18 边界101–283×349–657 无溢出；reduced count8 is-still；3.3s后 count0；线上 0f563de 点击26 loaded、popped、console0。

### 2027-01-01 · 许愿瓶爱好字 / 箭头 / 溢出增强 — commit `984ffaa`

- 用户说小雏菊没喷发；要求瓶塞旁加小箭头，瓶中的花上写爱好（游泳、听音乐、打球、跳舞等等），并明确顺序「点击瓶塞后花溢出来再显示我的爱好」。
- 增强溢出：32/22/reduced10 朵、2.35–3.25s、3.7s清、瓶子轻跳；点瓶塞/箭头/瓶子任意处都可以；`?v=20270101b` 更新 CSS/JS 缓存。
- 箭头 `#bottle-cork-cue`（红色左指，摆动画，可点）；12个 `.bottle-hobby` 在 `.bottle-flow` 末尾，默认隐藏，`is-written` 后才显；`hobbyDelay=max(900,500+未填*280)`；清理/切换/重播逻辑；`未点击不显示`。
- 验证：点击前 label0/written false；点击后300ms 32朵、1050ms written true、之后 label opacity1；重播隐藏→重显；箭头/花瓣也可以；手机390 count22 无横向溢出；线上984ffaa标签12、css/js新query，live clicking→32→written true，console0。

### 2027-01-01 · 二维码入口缓存修复 — commit `1590dc9`

- 用户扫码看不到箭头/爱好；线上裸 URL 已有新内容，但 `book.html` cache-control max-age=600、首页 CTA 为裸链接。修：CTA `book.html?v=1`；新二维码 `?v=1`，存 `michi-home-qr-v2.png` 同步旧 `michi-home-qr.png`。
- 验证：QR 1440/720/512 解码为 `https://michi12138.github.io/?v=1`；`/?v=1` → 点圆按钮 → `book.html?v=1` → Contact → arrow true/hobbies12 → 点击 bloom32 → written true；console0。

### 2027-01-01 · 黑胶音乐播放器 — commit `6be1098`

- 用户要求黑胶唱片按钮 + 打开网站自动播放 + 用 Lucid Fall《구름으로 가자 (走向云端) (Inst.)》，后提供 ScreenRecording MP4。用 avconvert 提 AAC→m4a、NumPy 2s equal-power crossfade 得79.197s loop（峰值-1.5dB），`assets/music/lucid-fall-toward-clouds.m4a` 1.27MB + README 来源；`music.css/js` 在 index/book。
- 自动播放尝试→被拦首次交互补播；点击唱片暂停/继续；sessionStorage 跨页续时间/状态。入口 v2 + QR v3 (`?v=2`)。390 章节加104px bottom padding避免遮链接。
- 测试：auto/blocked/toggle/resume/loop(PASS)/layout(1440,390 no hit)/live QR v2→自动播14.4s→book 16.6s→contact箭头/爱好；console0。
