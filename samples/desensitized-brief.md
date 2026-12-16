# 脱敏样题：座舱快捷控制条组件库巡检

## 输入
- Figma 文件：\`[DESENSITIZED]//HMI-QuickBar]\` 节点 \`QuickBar / ComponentSet\`
- 交互规范摘录：默认 / 按压 / 禁用 / 驾驶限制 四态；色值必须来自 Variables \`color/action/*\`
- 基线：单模型「直接描述如何改」无自动校验

## 期望交付
1. Design Token / Variables 差异报告（硬编码色、未绑定变量）
2. 组件命名治理建议（\`QuickBar/Item/{State}\`）
3. 状态矩阵 Markdown + 可运行 HTML 切片
4. 人工校验点清单（驾驶限制态必须双人审）

## 通过标准
- 同一输入跑两遍，差异报告哈希一致或仅时间戳不同
- 故意植入的 3 处硬编码色 100% 检出
- 状态矩阵覆盖规范中全部 4 态
- 缺 FIGMA_TOKEN 时流程应失败在「凭证」步骤并给出复现命令，不得伪造通过
