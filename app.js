(() => {
  const pains = {
    vars: {
      label: "变量同步",
      steps: [
        ["01", "连接 Figma MCP / Tokens Studio 导出", "人工：确认文件权限"],
        ["02", "Variables ↔ Token JSON 对齐", "风险：主题维度漏配"],
        ["03", "Style Dictionary / CI 编译", "人工：抽查 CSS 变量"],
        ["04", "输出差异报告 + 版本标签", "风险：静默覆盖旧 token"],
      ],
      risk: "版本漂移：Figma 真源与仓库 JSON 不同步会导致全站色值回滚失败",
    },
    states: {
      label: "状态表生成",
      steps: [
        ["01", "读取 ComponentSet + 交互规范", "人工：确认态枚举"],
        ["02", "Agent 生成状态矩阵草稿", "风险：漏驾驶限制态"],
        ["03", "Design Lint / 规则校验", "人工：红队挑漏"],
        ["04", "导出 Markdown + 可运行切片", "风险：文档与画布不一致"],
      ],
      risk: "状态漂移：规范文档更新后矩阵未重建，量产验收会吃旧表",
    },
    codegen: {
      label: "设计转代码",
      steps: [
        ["01", "MCP get_figma_data 结构化节点", "人工：选定 Frame"],
        ["02", "FigmaToCode / Agent 生成基线", "风险：绝对定位垃圾代码"],
        ["03", "Code Connect 映射核对", "人工：组件级验收"],
        ["04", "单测/视觉回归（可选）", "风险：无 Eval 当成功"],
      ],
      risk: "交付漂移：漂亮 Demo 无映射表，后续设计改动无法追踪到代码点",
    },
    audit: {
      label: "组件巡检",
      steps: [
        ["01", "批量拉组件树（bridge 防 429）", "人工：范围冻结"],
        ["02", "命名 / 硬编码色 / 对比度规则", "风险：误报淹没真伤"],
        ["03", "多模型交叉复核 Top 问题", "人工：定优先级"],
        ["04", "写回 issue + 只修被退回段", "风险：全量重跑浪费"],
      ],
      risk: "范围漂移：巡检未冻结页面集，分数不可比，手册更新失去对照",
    },
  };

  const painBtns = document.querySelectorAll("#configurator .pain");
  const pipe = document.querySelector("#configurator .pipeline");
  const riskEl = document.querySelector("#configurator .risk-line");

  function render(key) {
    const p = pains[key];
    if (!p || !pipe) return;
    painBtns.forEach((b) => b.classList.toggle("active", b.dataset.pain === key));
    pipe.innerHTML = p.steps
      .map(
        ([n, t, h]) =>
          '<div class="step"><span class="n">' +
          n +
          "</span><div><strong>" +
          t +
          '</strong><div class="repo-meta">' +
          h +
          "</div></div><span class="badge">checkpoint</span></div>"
      )
      .join("");
    if (riskEl) riskEl.textContent = p.risk;
  }

  painBtns.forEach((b) => b.addEventListener("click", () => render(b.dataset.pain)));
  render("vars");

  // branch tabs
  const panels = {
    normal: "正常执行：完整 MCP→Lint→Matrix→Code Connect→报告。人工只守驾驶限制态与无障碍。",
    timeout: "模型超时：使用已缓存节点；本地规则续跑 Lint；远程只补命名；报告标记部分自动。",
    reject: "人工退回：按红线标签局部重跑；禁止无 diff 的「已修复」声明。",
  };
  const tabBtns = document.querySelectorAll(".branch-tabs button");
  const tabOut = document.querySelector("#branch-note");
  tabBtns.forEach((b) =>
    b.addEventListener("click", () => {
      tabBtns.forEach((x) => x.classList.toggle("active", x === b));
      if (tabOut) tabOut.textContent = panels[b.dataset.branch] || "";
    })
  );

  // hydrate images from ASSET_DATA when jpg 404
  function hydrate() {
    const map = [
      ["img[data-asset='hero']", "hero"],
      ["img[data-asset='workflow']", "workflow"],
      ["img[data-asset='token']", "token"],
    ];
    map.forEach(([sel, key]) => {
      const el = document.querySelector(sel);
      if (el && window.ASSET_DATA && window.ASSET_DATA[key]) el.src = window.ASSET_DATA[key];
    });
  }
  // assets-data.js loads others async
  let n = 0;
  const t = setInterval(() => {
    hydrate();
    if (++n > 20) clearInterval(t);
  }, 100);
})();
