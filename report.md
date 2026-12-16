# 方向 04 完整长文报告

> 站点：https://wulinjun007.github.io/sidebiz-04-figma-ai-workflow/
> 仓库：https://github.com/wulinjun007/sidebiz-04-figma-ai-workflow
> 本地：/workspace/sidebiz-sites/04-figma-ai-workflow/
> 检索日：2026-12-16 America/Los_Angeles

## 0. 证据口径
- 闲鱼「小卤蛋也」AI 手册：全店 17,674 / 97%（全店累计≠单品）。
- 小红书知识库类中位约 69 元；垂直 Figma+AI 工作流成交样本未知。

## 1. 专家四点与重写需求
详见站点 #rewrite。专家会多做：健康度目标函数、Token 漂移 diff、失败案例、废弃策略、合同式售后边界。一手素材：Variables 导出、lint 原件、changelog、退款原文。工具：Tokens Studio、Figma MCP、Design Lint、Code Connect、Style Dictionary、rubric。客观依据：报告哈希、检出率、覆盖清单、公开 commit。

重写需求：可周更 MVP（≥2 章，含步骤/示例/对比/Eval/失败案例）+ 三档定价 + 7 天咨询/收藏验证 + 禁止无凭证实测通过。

## 2. 年薪分层
30–80w 效率放大器；100–300w 自动实验台；500w–千万 红队与新标尺；上亿 路线沙盘。关键：人守目标函数与裁判。

## 3. GitHub 研究（18）
统一样题见 samples/desensitized-brief.md。评分权重 40/30/20/10。

### #01 GLips/Figma-Context-MCP · 94 · ★16451
- URL: https://github.com/GLips/Figma-Context-MCP
- commit: `c083d65` (2026-06-24)
- 状态: 实测受限
- 机制: Framelink MCP：把 Figma 节点布局/样式结构化喂给 Cursor 等编码 Agent
- 借用: 手册样题的「读稿」入口：统一节点 JSON，再挂 Token 校验与状态矩阵 Agent
- 位置: 本地 MCP 客户端；远程 Figma REST；上下文在 IDE；模型由 Cursor/Claude 调度
- 试跑: `npx figma-developer-mcp --figma-api-key=$FIGMA_TOKEN  # 通过：对同一节点两次 get_figma_data 字段稳定，且能导出组件树`

### #02 grab/cursor-talk-to-figma-mcp · 92 · ★7168
- URL: https://github.com/grab/cursor-talk-to-figma-mcp
- commit: `ddd90f3` (2026-07-26)
- 状态: 实测受限
- 机制: TalkToFigma 双向 MCP：Agent 可读画布也可写节点（含 set_image_fill / rename_node）
- 借用: 组件命名治理与状态变体批量改名；超时后用插件通道重试
- 位置: 本地插件+MCP；Figma 桌面；写操作需人工确认点；远程大模型
- 试跑: `git clone https://github.com/grab/cursor-talk-to-figma-mcp && bun install && bun socket  # 通过：rename_node 可回滚且审计日志可查`

### #03 southleft/figma-console-mcp · 91 · ★3614
- URL: https://github.com/southleft/figma-console-mcp
- commit: `5a5d1d3` (2026-12-10)
- 状态: 源码或文档可见
- 机制: Design System as API：提取/创建/调试变量与组件，面向设计系统巡检
- 借用: 变量漂移巡检与 WCAG/命名规则批跑，输出差异报告
- 位置: 本地 MCP；Figma 文件权限；结果落本地 JSON；多模型可挂评判
- 试跑: `git clone https://github.com/southleft/figma-console-mcp && npm i && npm start  # 通过：对示例库跑出 variables diff 非空且可复现`

### #04 tokens-studio/figma-plugin · 89 · ★1639
- URL: https://github.com/tokens-studio/figma-plugin
- commit: `91e9d6c` (2026-12-14)
- 状态: 源码或文档可见
- 机制: Tokens Studio：Design Token 权威源，多主题/多维度变量同步
- 借用: 手册「Token 真源」章节：以插件为源，AI 只做校验与 PR 描述
- 位置: Figma 插件；token JSON 可进 Git；CI 可接 style-dictionary
- 试跑: `开 Tokens Studio → Export JSON → style-dictionary build  # 通过：两次导出 hash 一致且 CSS 变量可编译`

### #05 figma/code-connect · 88 · ★1625
- URL: https://github.com/figma/code-connect
- commit: `d1c3408` (2026-12-09)
- 状态: 源码或文档可见
- 机制: Code Connect：设计组件 ↔ 代码组件映射，Dev Mode 可跳转
- 借用: 交付验收标准：状态矩阵生成后必须挂上 Code Connect 映射表
- 位置: CLI/仓库；远程 Figma；映射文件进 Git；CI 可检查缺失映射
- 试跑: `npx @figma/code-connect connect  # 通过：示例 Button 主状态全部有 code 映射且 parse 无错`

### #06 onlook-dev/onlook · 87 · ★28356
- URL: https://github.com/onlook-dev/onlook
- commit: `ed8ab9a` (2026-12-16)
- 状态: 源码或文档可见
- 机制: 开源 AI-First 可视化设计/前端编辑器，设计即代码
- 借用: 手册「探索态」：用可视化编辑快速试交互，再回灌 Figma 规范
- 位置: 本地/桌面客户端；可接远程模型；项目文件本地；人审发布
- 试跑: `git clone https://github.com/onlook-dev/onlook && bun i && bun dev  # 通过：打开示例项目可热改样式且导出代码可构建`

### #07 awdr74100/figwright · 86 · ★1750
- URL: https://github.com/awdr74100/figwright
- commit: `2014518` (2026-12-12)
- 状态: 源码或文档可见
- 机制: 双向 Figma MCP：设计→框架感知代码，也可 code→Figma
- 借用: 异常恢复：代码侧修复后推回画布，减少单向漂移
- 位置: 本地 MCP；远程模型；双向同步需冲突策略；文件在 Figma+Git
- 试跑: `查阅 README 安装 MCP → 对同一 Frame 做 design→code→push-back  # 通过：往返后关键 Token 名不变`

### #08 gethopp/figma-mcp-bridge · 84 · ★1039
- URL: https://github.com/gethopp/figma-mcp-bridge
- commit: `17c62e4` (2026-11-25)
- 状态: 源码或文档可见
- 机制: Plugin+MCP 旁路 API 限额，提升批量读取稳定性
- 借用: 大批量组件巡检时的限流降级与重试队列
- 位置: 本地插件桥；Figma；缓存本地；模型侧只消费缓存
- 试跑: `npm i -g 按 README 启动 bridge  # 通过：连续 50 次节点读取无 429 或可自动退避`

### #09 lukasoppermann/design-tokens · 83 · ★1132
- URL: https://github.com/lukasoppermann/design-tokens
- commit: `0acc078` (2026-02-16)
- 状态: 源码或文档可见
- 机制: Figma 插件导出 Amazon Style Dictionary 兼容 Token JSON
- 借用: 无 Tokens Studio 时的轻量导出基线，便于 AI 做 diff
- 位置: Figma 插件；JSON→CI；本地构建；人工审 theme
- 试跑: `插件 Export → npx style-dictionary build  # 通过：输出 CSS/JSON 与黄金样本 diff 为空`

### #10 Manavarya09/design-extract · 82 · ★5338
- URL: https://github.com/Manavarya09/design-extract
- commit: `a6e4414` (2026-12-09)
- 状态: 源码或文档可见
- 机制: 一键抽取站点设计系统：DTCG tokens / 语义层
- 借用: 竞品或旧站→Token 初稿，再人工对齐 Figma Variables
- 位置: CLI；目标 URL；输出本地；可再喂给 LLM 清洗命名
- 试跑: `npx design-extract <url>  # 通过：生成 DTCG JSON 且颜色/字号层可被 Tokens Studio 导入`

### #11 plugin87/ux-ui-agent-skills · 81 · ★3318
- URL: https://github.com/plugin87/ux-ui-agent-skills
- commit: `d0ee2fa` (2026-11-18)
- 状态: 源码或文档可见
- 机制: 面向 Claude Code/Cursor 的设计系统 Agent Skills（DTCG/组件规范）
- 借用: 把手册步骤写成可加载 skill，减少提示词漂移
- 位置: 本地 skill 文件；IDE Agent；无强制云端；版本进 Git
- 试跑: `按 README 安装 skills 后让 Agent 审计示例库  # 通过：输出含命名违规列表且可复跑`

### #12 BuilderIO/figma-html · 80 · ★3730
- URL: https://github.com/BuilderIO/figma-html
- commit: `2b24434` (2025-08-19)
- 状态: 官方演示可见
- 机制: 任意网页→可编辑 Figma（html-to-design）
- 借用: 从线上真实页回流画布，做「现状 vs 规范」对照素材
- 位置: 插件/服务；远程转换；结果进 Figma；人工整理图层
- 试跑: `按仓库说明用插件导入公开页  # 通过：导入后主要色板可被识别为 Variables 候选`

### #13 bernaferrari/FigmaToCode · 79 · ★5314
- URL: https://github.com/bernaferrari/FigmaToCode
- commit: `b6284eb` (2026-12-12)
- 状态: 源码或文档可见
- 机制: Figma→HTML/Tailwind/Flutter/SwiftUI 响应式导出
- 借用: 状态矩阵「可运行前端」基线，不依赖大模型幻觉布局
- 位置: Figma 插件；本地导出；无模型也可跑；人审样式
- 试跑: `安装插件 → Export Tailwind  # 通过：导出可在 Vite 空项目 npm run build 通过`

### #14 figma/mcp-server-guide · 78 · ★2637
- URL: https://github.com/figma/mcp-server-guide
- commit: `e148867` (2026-12-15)
- 状态: 源码或文档可见
- 机制: 官方 Figma MCP 使用指南与 skills 版本说明
- 借用: 手册更新机制对齐官方 skills 版本号，避免过时教法
- 位置: 文档；官方 MCP；版本随仓库更新；人工跟进 changelog
- 试跑: `阅读 README 并核对 Dev Mode MCP 权限  # 通过：官方示例 prompt 在有权限文件上返回结构`

### #15 destefanis/design-lint · 76 · ★522
- URL: https://github.com/destefanis/design-lint
- commit: `4c3c40c` (2023-11-16)
- 状态: 源码或文档可见
- 机制: Figma Design Lint：样式/Token 使用违规扫描
- 借用: 人工校验点前的静态红灯：未用 Variables 的硬编码色
- 位置: Figma 插件；结果在插件面板；可截图进报告
- 试跑: `运行 Design Lint 于示例文件  # 通过：故意硬编码色可被检出`

### #16 mikaelvesavuori/figmagic · 75 · ★861
- URL: https://github.com/mikaelvesavuori/figmagic
- commit: `164e433` (2025-01-09)
- 状态: 源码或文档可见
- 机制: Figmagic：从 Figma 生成 Token/图形元素，对接 DevOps
- 借用: CI 里定期拉取 Token，做手册「周更」自动化骨架
- 位置: CLI；Figma Token；输出进仓库；CI cron
- 试跑: `npx figmagic  # 通过：.figmagicrc 指向演示文件且生成 tokens 目录`

### #17 figma/sds · 74 · ★882
- URL: https://github.com/figma/sds
- commit: `05525f7` (2026-10-02)
- 状态: 源码或文档可见
- 机制: Simple Design System：Variables/Styles/Components 教学基线库
- 借用: 手册示例文件可直接 fork SDS，避免从零编造组件
- 位置: Figma 社区文件+代码；只读学习；本地克隆
- 试跑: `clone 仓库并打开配套 Figma 社区文件  # 通过：Variables 集合与代码 token 命名可对照`

### #18 arinspunk/claude-talk-to-figma-mcp · 73 · ★694
- URL: https://github.com/arinspunk/claude-talk-to-figma-mcp
- commit: `c7adf24` (2026-04-18)
- 状态: 源码或文档可见
- 机制: Claude Desktop 向 Figma 读写的 MCP 实现
- 借用: 多模型对抗：同一巡检任务用 Claude 与 GPT 交叉找漏
- 位置: Claude Desktop MCP；Figma；本地；人工合并结论
- 试跑: `配置 claude_desktop_config.json 后重启  # 通过：列出当前页 Frame 名称与插件一致`

Top3 实测受限原因：本执行环境无 FIGMA_API_KEY / Figma 桌面插件桥。最值得移植：节点缓存 + 规则 Lint 与 LLM 命名分工。

## 4–10
7 问、配置器、100×（不改代码）、20 风险、20 模型、5 轮迭代、末页验证：见站点锚点与 iterations/ROUND_LOG.md。

## 部署说明
- public repo；main + gh-pages；无自定义 Actions。
- 图片以 assets-data-*.js 嵌入，避免纯二进制推送失败。