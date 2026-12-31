# Daria Studio 参考资料记录

> 用户 2027-01-01 明确要求：“https://daria-studio.pages.dev/，你牢牢记住这个网站的内容。”
> 本文件记录站点结构、文案、动效与技术事实，供本站后续页面参考；**不复制其图片、签名、作品和品牌资产**。
> 记录时间：2027-01-01（Asia/Shanghai）。参考快照来自公开 HTML、`style.css`、`study.js`、`story/story.js`、`story/scene-depth.js`、`scroll-journey.js` 与按钮 SVG。

## 一句话

Daria Studio 是一本可以在纸上“穿行”的创意作品集：奶油纸色背景、手绘蜡笔签名、Silkscreen 像素按钮
“scroll to step inside”；点击或滚动后穿过玻璃门，先看到 intro 大字，再依次经过 3 个漂浮在景深里的作品
（01 Pink / 02 Green / 03 Golden），最后所有星星被装进玻璃许愿瓶，旁边浮出 Contact me。

## 可见结构 / 文案（首页 HTML）

- `<title>Daria Studio</title>`；只有一个 sr-only 的 `<h1>Daria Studio</h1>`。
- 固定全屏 `<canvas id="scene">`；有 `#grain` 纸纹层。
- 左上：手绘蜡笔字签名图 `assets/title-previews/daria-studio-crayon-v3.png`（白天/夜晚两份同一图片）。
- 底部按钮 `#hint`（192×44、圆角 28、奶油底、1.5px 墨线、3px 偏移硬阴影）＝ 鼠标线稿 + 像素字图
  `assets/scroll-to-step-inside-pixel.svg`，alt = **scroll to step inside**。
- intro 是一张字图（alt 文案）：
  “Hey! You've arrived at the portfolio of Daria – a Product manager & AI Creator. welcome you to my creative universe”。
- 3 个作品插槽（不是 3 个 HTML 页面）：Pink、Green、Golden；右侧小标签为 `01 Pink`、`02 Green`、`03 Golden`，
  各自带一枚 `--swatch` 色点。
- 最后 `#contact`：
  - 大标题 `Contact me`（Georgia 粗体衬线）。
  - 三行：Email、XiaoHongShu（咕噜蛋Daria）、GitHub（Daria1216）；每行右侧 `COPY` 或 `OPEN` 像素小按钮。
  - 状态文案：邮箱复制成功/失败、`正在展开纸片…`、错误提示等。
- `#scroll-space` 负责撑出长滚动高度。

## 动效 / 叙事

- 入口：纸面上有玻璃、纸片/门；点击 `#hint` 调用 `scrollJourney.goTo(1.4 / END)`。按钮消失，镜头推进。
- `study.js`：`END = 5.15`，`STOPS = [0, 1.22, 2.35, 3.48, 5.15]`；加 intro 后
  `INTRO_LENGTH = 1`。三个作品的阅读中心为 `p = 0.22 / 1.35 / 2.48`（story 的 p 坐标）。
- `story/story.js`：
  - 世界由 InstancedMesh 星星填充；`makeStarFloor()` 把星星（五角）平铺成地面印记；
  - 星星在镜头穿过时有 gather/release，被重新排列；
  - 结尾 `reveal`（约 p=2.98–3.29）出现玻璃许愿瓶（LatheGeometry 内外壁+瓶口+软木塞），
    1800 多/上千星星沿瓶口进入瓶内；另有 360 endingDust、96 endingFloat；
  - 瓶子在鼠标划动时会晃，瓶内星星会滞后摆动；
  - `body.dataset.chapter` 按 journey 更新（0–4），用来驱动章节样式；
  - 最后 Contact 文字保持左边留白，星星避开文字，聚在周围和瓶内。
- 镜头深度（`scene-depth.js` 原文逻辑）：
  - `offset` = 离阅读停留点的有符号距离；`distance = max(180, 1050 - offset*1300)`；
  - `scale = 1050 / distance`；
  - `opacity = smooth((offset+1.15)/.95) * (1 - smooth((offset-.10)/.66))`。
  - 即：远处小/淡 → 接近时放大到 1 → 越过时继续放大并淡出。反向滚动会沿同一路径返回。
- 技术：Three.js（scene、camera、instanced particles、shader 材质）、GSAP + ScrollTrigger、
  自定义 `createScrollJourney`、`sceneDepth`。滚动到 stop 后由手势触发完整飞行，不是 scroll-snap。
- 字体：Silkscreen（像素，按钮/Contact 小按钮）、Georgia 衬线（Contact 标题）、system sans（正文）、
  等宽字体（右侧作品标签）；左上品牌字是手绘 crayon 图片而非网页字体。

## 视觉词

- 奶油纸：`#f3eedb`；墨色：`#242821`；Contact 墨灰 `#3c3c39`。
- 其余大量留白、超大字 intro、很小的等宽编号、3 个圆形颜色样本；纸纹和轻微颗粒是重要质感。
- 景深是主角：作品是固定在空间里的平面，镜头往前移动时它放大、过曝、翻转；不是平铺卡片。
- 星星并不是装饰星光，而是整个空间里的实体；结尾所有星星被“收进”玻璃许愿瓶。

## 我们的翻译（据用户 2027-01-01 的大方向）

- 网页骨架要像它：入口 → 个人小书首页 → 3 个章节 → Contact me。
- 本站 3 章为：**个人介绍、项目和实习经历、个人技能和优势**；内容来自用户的 AI 产品简历。
- **不用星星，改成真实小雏菊**：雏菊飘在章节景深里，最后的玻璃许愿瓶装满真实雏菊。
- 用已保存的 `assets/character/michi-pixar-v3-cutout.webp`（LITTLE MICHI · V3）作为 3D 小人，不用旧 WIP 的
  three.js 实时小绿裙模型。
- 书本首屏沿用 stash 里的旧书页 WIP（图1）：左侧肖像、右侧打开的小书、目录三项；照片与书之间的
  接缝要改成柔和自然的过渡。
- 用户说 Contact me 页“再另说”，先只做能到的轻量版，不擅自补电话/微信等隐私信息。
