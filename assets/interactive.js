(function () {
  "use strict";

  const DEG = Math.PI / 180;
  const REF_BASIS = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ];
  const REF_LABELS = ["I₁", "I₂", "I₃"];
  const CUR_LABELS = ["i₁", "i₂", "i₃"];
  const COMP_COLORS = ["#2563eb", "#15803d", "#c2410c"];

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const scaleVec = (v, s) => [v[0] * s, v[1] * s, v[2] * s];
  const addVec = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const norm = (v) => Math.hypot(v[0], v[1], v[2]);
  const fmtSigned = (v) => {
    const clean = Math.abs(v) < 5e-4 ? 0 : v;
    return (clean >= 0 ? "+" : "−") + Math.abs(clean).toFixed(3);
  };
  const fmtPlain = (v) => {
    const clean = Math.abs(v) < 5e-4 ? 0 : v;
    return (clean < 0 ? "−" : "") + Math.abs(clean).toFixed(3);
  };

  function matMul(A, B) {
    const out = [
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ];
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        out[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j];
      }
    }
    return out;
  }

  function matVec(M, v) {
    return [
      M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2],
      M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2],
      M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2],
    ];
  }

  function transpose(M) {
    return [
      [M[0][0], M[1][0], M[2][0]],
      [M[0][1], M[1][1], M[2][1]],
      [M[0][2], M[1][2], M[2][2]],
    ];
  }

  function computeShifter(rxDeg, ryDeg, rzDeg) {
    const ax = -rxDeg * DEG;
    const ay = -ryDeg * DEG;
    const az = -rzDeg * DEG;
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const cy = Math.cos(ay), sy = Math.sin(ay);
    const cz = Math.cos(az), sz = Math.sin(az);
    const Rx = [
      [1, 0, 0],
      [0, cx, -sx],
      [0, sx, cx],
    ];
    const Ry = [
      [cy, 0, sy],
      [0, 1, 0],
      [-sy, 0, cy],
    ];
    const Rz = [
      [cz, -sz, 0],
      [sz, cz, 0],
      [0, 0, 1],
    ];
    return matMul(Rx, matMul(Ry, Rz));
  }

  function projectPoint(pt, cam, w, h, scale) {
    const ca = Math.cos(cam.azim);
    const sa = Math.sin(cam.azim);
    const ce = Math.cos(cam.elev);
    const se = Math.sin(cam.elev);

    const ex = -sa * pt[0] + ca * pt[1];
    const ey = -se * ca * pt[0] - se * sa * pt[1] + ce * pt[2];
    const depth = ce * ca * pt[0] + ce * sa * pt[1] + se * pt[2];
    const persp = 1 / (1 - depth * 0.055);
    return {
      x: w * 0.5 + ex * scale * persp,
      y: h * 0.52 - ey * scale * persp,
      depth,
    };
  }

  function setupHiDPICanvas(canvas, heightPx) {
    const cssW = Math.max(260, canvas.parentElement?.clientWidth || 420);
    const cssH = heightPx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      canvas.style.height = `${cssH}px`;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    return { ctx, w: cssW, h: cssH };
  }

  function attachOrbitDrag(canvas, getCam, setCam, onChange) {
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const cam = getCam();
      setCam({
        azim: cam.azim - dx * 0.009,
        elev: clamp(cam.elev + dy * 0.009, -1.45, 1.45),
      });
      onChange();
    });
    const stop = (e) => {
      if (!dragging) return;
      dragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
  }

  function drawUnitGrid(ctx, cam, w, h, scale, radius) {
    ctx.save();
    ctx.strokeStyle = "#e2e8df";
    ctx.lineWidth = 1;
    ctx.beginPath();
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const p = projectPoint([Math.cos(a) * radius, Math.sin(a) * radius, 0], cam, w, h, scale);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = "#e8ede5";
    for (const axis of [
      [[-radius, 0, 0], [radius, 0, 0]],
      [[0, -radius, 0], [0, radius, 0]],
      [[0, 0, -radius * 0.65], [0, 0, radius]],
    ]) {
      const a = projectPoint(axis[0], cam, w, h, scale);
      const b = projectPoint(axis[1], cam, w, h, scale);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawArrow3D(ctx, cam, w, h, scale, p0, p1, color, width, dashed) {
    const a = projectPoint(p0, cam, w, h, scale);
    const b = projectPoint(p1, cam, w, h, scale);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    if (len < 1.5) return { a, b };

    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width || 2.2;
    ctx.lineCap = "round";
    if (dashed) ctx.setLineDash([5, 4]);

    const headLen = Math.min(10, Math.max(5, len * 0.25));
    const ux = dx / len;
    const uy = dy / len;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x - ux * headLen * 0.65, b.y - uy * headLen * 0.65);
    ctx.stroke();

    if (!dashed) {
      ctx.setLineDash([]);
      const angle = Math.atan2(dy, dx);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - headLen * Math.cos(angle - 0.38), b.y - headLen * Math.sin(angle - 0.38));
      ctx.lineTo(b.x - headLen * Math.cos(angle + 0.38), b.y - headLen * Math.sin(angle + 0.38));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return { a, b };
  }

  function drawLabelPill(ctx, x, y, text, color, bg) {
    ctx.save();
    ctx.font = '650 12px "Microsoft YaHei UI", ui-sans-serif, system-ui, sans-serif';
    const tw = ctx.measureText(text).width;
    const pw = tw + 10;
    const ph = 20;
    const rx = x - pw / 2;
    const ry = y - ph / 2;
    ctx.fillStyle = bg || "rgba(255,255,255,0.92)";
    ctx.strokeStyle = "rgba(24,41,30,0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(rx, ry, pw, ph, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color || "#18291e";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y + 0.5);
    ctx.restore();
  }

  function drawArc3D(ctx, cam, w, h, scale, v1, v2, radius, color) {
    const d = clamp(dot(v1, v2), -1, 1);
    const theta = Math.acos(d);
    if (theta < 0.03) return theta;

    const pts = [];
    const steps = 22;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      let vec;
      if (theta > Math.PI - 0.04) {
        const ortho = Math.abs(v1[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
        const p = [
          v1[1] * ortho[2] - v1[2] * ortho[1],
          v1[2] * ortho[0] - v1[0] * ortho[2],
          v1[0] * ortho[1] - v1[1] * ortho[0],
        ];
        const pn = norm(p) || 1;
        const unit = scaleVec(p, 1 / pn);
        vec = addVec(scaleVec(v1, Math.cos(f * theta)), scaleVec(unit, Math.sin(f * theta)));
      } else {
        const s = Math.sin(theta);
        const w1 = Math.sin((1 - f) * theta) / s;
        const w2 = Math.sin(f * theta) / s;
        vec = addVec(scaleVec(v1, w1), scaleVec(v2, w2));
      }
      pts.push(projectPoint(scaleVec(vec, radius), cam, w, h, scale));
    }

    const origin = projectPoint([0, 0, 0], cam, w, h, scale);
    ctx.save();
    ctx.fillStyle = "rgba(22, 163, 74, 0.14)";
    ctx.beginPath();
    ctx.moveTo(origin.x, origin.y);
    for (const p of pts) ctx.lineTo(p.x, p.y);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = color || "#15803d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.stroke();

    const mid = pts[Math.floor(pts.length / 2)];
    drawLabelPill(ctx, mid.x, mid.y, `${(theta / DEG).toFixed(1)}°`, "#14532d", "rgba(240,253,244,0.95)");
    ctx.restore();
    return theta;
  }

  // Smooth Parula/Viridis-inspired ramp for heatmaps
  function valueToColor(val, min, max) {
    const t = clamp((val - min) / (max - min), 0, 1);
    const stops = [
      [53, 42, 135],
      [15, 92, 221],
      [18, 157, 179],
      [144, 191, 90],
      [249, 251, 21],
    ];
    const scaled = t * (stops.length - 1);
    const idx = Math.min(stops.length - 2, Math.floor(scaled));
    const frac = scaled - idx;
    const c0 = stops[idx];
    const c1 = stops[idx + 1];
    const r = Math.round(c0[0] + (c1[0] - c0[0]) * frac);
    const g = Math.round(c0[1] + (c1[1] - c0[1]) * frac);
    const b = Math.round(c0[2] + (c1[2] - c0[2]) * frac);
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return {
      bg: `rgb(${r}, ${g}, ${b})`,
      fg: luma > 138 ? "#111827" : "#f9fafb",
    };
  }

  function makeButton(label, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lab-btn";
    btn.textContent = label;
    btn.addEventListener("click", onClick);
    return btn;
  }

  function makeSlider(labelText, min, max, step, value, unit, onInput) {
    const row = document.createElement("label");
    row.className = "lab-slider-row";
    const name = document.createElement("span");
    name.className = "lab-slider-name";
    name.textContent = labelText;
    const input = document.createElement("input");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    input.value = String(value);
    const valEl = document.createElement("span");
    valEl.className = "lab-slider-val";
    valEl.textContent = `${value}${unit}`;
    input.addEventListener("input", () => {
      const v = Number(input.value);
      valEl.textContent = `${v}${unit}`;
      onInput(v);
    });
    row.append(name, input, valEl);
    return {
      el: row,
      input,
      setValue(v) {
        input.value = String(v);
        valEl.textContent = `${v}${unit}`;
      },
    };
  }

  // =========================================================================
  // Widget 1: 3D Shifter Tensor & Live Direction-Cosine / Angle Heatmaps
  // =========================================================================
  function mountShifterLab(container) {
    const state = {
      rz: 35,
      ry: 20,
      rx: 25,
      active: [0, 0],
      mode: "both", // "both" | "cos" | "deg"
      cam: { azim: 0.78, elev: 0.44 },
    };

    const presets = [
      { label: "讲义原图姿态", rz: 35, ry: 20, rx: 25 },
      { label: "两系重合 (δ = I)", rz: 0, ry: 0, rx: 0 },
      { label: "绕 Z 转 45°", rz: 45, ry: 0, rx: 0 },
      { label: "90° 轴轮换", rz: 90, ry: 90, rx: 0 },
    ];

    const root = document.createElement("div");
    root.className = "lab-root";

    // Toolbar
    const toolbar = document.createElement("div");
    toolbar.className = "lab-toolbar";
    const presetBtns = presets.map((p) => {
      const b = makeButton(p.label, () => {
        state.rz = p.rz;
        state.ry = p.ry;
        state.rx = p.rx;
        sRz.setValue(p.rz);
        sRy.setValue(p.ry);
        sRx.setValue(p.rx);
        update();
      });
      return { btn: b, preset: p };
    });
    presetBtns.forEach(({ btn }) => toolbar.append(btn));
    const resetCamBtn = makeButton("重置视角", () => {
      state.cam = { azim: 0.78, elev: 0.44 };
      draw();
    });
    resetCamBtn.classList.add("lab-btn-ghost");
    toolbar.append(resetCamBtn);
    root.append(toolbar);

    // Main 2-column grid
    const grid = document.createElement("div");
    grid.className = "lab-grid";

    // Left: 3D canvas
    const canvasCol = document.createElement("div");
    canvasCol.className = "lab-canvas-wrap";
    const canvas = document.createElement("canvas");
    canvas.className = "lab-canvas";
    canvas.setAttribute("aria-label", "3D 双坐标系与投影夹角交互画布");
    const hint = document.createElement("p");
    hint.className = "lab-hint";
    hint.textContent = "拖拽画布旋转 3D 视角 · 悬停或点击右侧矩阵格高亮对应夹角与投影";
    canvasCol.append(canvas, hint);

    // Right: Sliders + Mode + Heatmaps + Selected readout
    const ctrlCol = document.createElement("div");
    ctrlCol.className = "lab-ctrl-col";

    const slidersBox = document.createElement("div");
    slidersBox.className = "lab-sliders";
    const sRz = makeSlider("绕 Z 轴 rz", -180, 180, 1, state.rz, "°", (v) => {
      state.rz = v;
      update();
    });
    const sRy = makeSlider("绕 Y 轴 ry", -90, 90, 1, state.ry, "°", (v) => {
      state.ry = v;
      update();
    });
    const sRx = makeSlider("绕 X 轴 rx", -180, 180, 1, state.rx, "°", (v) => {
      state.rx = v;
      update();
    });
    slidersBox.append(sRz.el, sRy.el, sRx.el);

    const modeBar = document.createElement("div");
    modeBar.className = "lab-mode-bar";
    const modeDefs = [
      { id: "both", label: "双矩阵" },
      { id: "cos", label: "方向余弦 δ" },
      { id: "deg", label: "夹角 θ (°)" },
    ];
    const modeBtns = modeDefs.map((m) => {
      const b = makeButton(m.label, () => {
        state.mode = m.id;
        updateMatrices();
      });
      return { id: m.id, btn: b };
    });
    modeBtns.forEach(({ btn }) => modeBar.append(btn));

    const matricesWrap = document.createElement("div");
    matricesWrap.className = "lab-heatmap-grid";

    const readout = document.createElement("div");
    readout.className = "lab-readout";

    ctrlCol.append(slidersBox, modeBar, matricesWrap, readout);
    grid.append(canvasCol, ctrlCol);
    root.append(grid);

    const proofBar = document.createElement("div");
    proofBar.className = "lab-proof-bar";
    root.append(proofBar);

    container.replaceChildren(root);

    function buildMatrixCard(title, isAngle) {
      const card = document.createElement("div");
      card.className = "lab-matrix-card";
      const h = document.createElement("div");
      h.className = "lab-matrix-title";
      h.textContent = title;
      const tbl = document.createElement("table");
      tbl.className = "lab-matrix";

      const thead = document.createElement("thead");
      const hr = document.createElement("tr");
      const corner = document.createElement("th");
      corner.textContent = "";
      hr.append(corner);
      for (const lbl of REF_LABELS) {
        const th = document.createElement("th");
        th.textContent = lbl;
        hr.append(th);
      }
      thead.append(hr);
      tbl.append(thead);

      const tbody = document.createElement("tbody");
      const cells = [];
      for (let k = 0; k < 3; k++) {
        const tr = document.createElement("tr");
        const rowTh = document.createElement("th");
        rowTh.textContent = CUR_LABELS[k];
        tr.append(rowTh);
        const rowCells = [];
        for (let K = 0; K < 3; K++) {
          const td = document.createElement("td");
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "lab-cell";
          btn.addEventListener("pointerenter", () => {
            if (state.active[0] !== k || state.active[1] !== K) {
              state.active = [k, K];
              updateSelectionOnly();
            }
          });
          btn.addEventListener("click", () => {
            state.active = [k, K];
            updateSelectionOnly();
          });
          td.append(btn);
          tr.append(td);
          rowCells.push(btn);
        }
        tbody.append(tr);
        cells.push(rowCells);
      }
      tbl.append(tbody);
      card.append(h, tbl);
      return { card, cells, isAngle };
    }

    const cosCard = buildMatrixCard("方向余弦 δ_kK = i_k · I_K", false);
    const degCard = buildMatrixCard("坐标轴夹角 θ_kK (°)", true);
    matricesWrap.append(cosCard.card, degCard.card);

    function draw() {
      const D = computeShifter(state.rx, state.ry, state.rz);
      const { ctx, w, h } = setupHiDPICanvas(canvas, 340);
      const scale = Math.min(w, h) * 0.34;
      drawUnitGrid(ctx, state.cam, w, h, scale, 1.08);

      const ak = state.active[0];
      const aK = state.active[1];
      const dVal = D[ak][aK];
      const curVec = D[ak];
      const refVec = REF_BASIS[aK];
      const projPt = scaleVec(refVec, dVal);

      // Draw shaded angle wedge + dashed perpendicular drop + projection
      drawArc3D(ctx, state.cam, w, h, scale, curVec, refVec, 0.48, "#15803d");
      drawArrow3D(ctx, state.cam, w, h, scale, curVec, projPt, "#64748b", 1.5, true);
      drawArrow3D(ctx, state.cam, w, h, scale, [0, 0, 0], projPt, "#16a34a", 3.6, false);

      // Sort all 6 basis arrows back-to-front by tip depth for clean 3D layering
      const items = [];
      for (let K = 0; K < 3; K++) {
        const vec = REF_BASIS[K];
        items.push({
          kind: "ref",
          idx: K,
          vec,
          label: REF_LABELS[K],
          color: K === aK ? "#1d4ed8" : "rgba(29, 78, 216, 0.55)",
          width: K === aK ? 3.1 : 2.1,
          depth: projectPoint(vec, state.cam, w, h, scale).depth,
        });
      }
      for (let k = 0; k < 3; k++) {
        const vec = D[k];
        items.push({
          kind: "cur",
          idx: k,
          vec,
          label: CUR_LABELS[k],
          color: k === ak ? "#dc2626" : "rgba(220, 38, 38, 0.55)",
          width: k === ak ? 3.1 : 2.1,
          depth: projectPoint(vec, state.cam, w, h, scale).depth,
        });
      }
      items.sort((a, b) => a.depth - b.depth);

      for (const it of items) {
        drawArrow3D(ctx, state.cam, w, h, scale, [0, 0, 0], it.vec, it.color, it.width, false);
        const lp = projectPoint(scaleVec(it.vec, 1.14), state.cam, w, h, scale);
        const isHot = (it.kind === "cur" && it.idx === ak) || (it.kind === "ref" && it.idx === aK);
        drawLabelPill(
          ctx,
          lp.x,
          lp.y,
          it.label,
          it.kind === "ref" ? "#1e40af" : "#b91c1c",
          isHot ? (it.kind === "ref" ? "#eff6ff" : "#fef2f2") : "rgba(255,255,255,0.88)"
        );
      }

      // Legend overlay in canvas corner
      drawLabelPill(ctx, 56, 18, "— I_K 参考基矢", "#1e40af", "rgba(255,255,255,0.92)");
      drawLabelPill(ctx, 56, 42, "— i_k 当前基矢", "#b91c1c", "rgba(255,255,255,0.92)");
    }

    function updateMatrices() {
      const D = computeShifter(state.rx, state.ry, state.rz);
      const ak = state.active[0];
      const aK = state.active[1];

      cosCard.card.hidden = state.mode === "deg";
      degCard.card.hidden = state.mode === "cos";
      matricesWrap.classList.toggle("is-single", state.mode !== "both");

      modeBtns.forEach(({ id, btn }) => btn.classList.toggle("is-active", state.mode === id));

      for (let k = 0; k < 3; k++) {
        for (let K = 0; K < 3; K++) {
          const val = D[k][K];
          const deg = Math.acos(clamp(val, -1, 1)) / DEG;
          const isHot = k === ak && K === aK;

          const cBtn = cosCard.cells[k][K];
          const cCol = valueToColor(val, -1, 1);
          cBtn.textContent = fmtPlain(val);
          cBtn.style.background = cCol.bg;
          cBtn.style.color = cCol.fg;
          cBtn.classList.toggle("is-hot", isHot);

          const dBtn = degCard.cells[k][K];
          const dCol = valueToColor(deg, 0, 180);
          dBtn.textContent = `${deg.toFixed(1)}°`;
          dBtn.style.background = dCol.bg;
          dBtn.style.color = dCol.fg;
          dBtn.classList.toggle("is-hot", isHot);
        }
      }

      const activeVal = D[ak][aK];
      const activeDeg = Math.acos(clamp(activeVal, -1, 1)) / DEG;
      readout.textContent = `当前选中：${CUR_LABELS[ak]} · ${REF_LABELS[aK]} = δ${ak + 1}${aK + 1} = cos(${activeDeg.toFixed(1)}°) = ${fmtSigned(activeVal)}`;

      // Orthogonality verification bar (§2-1-1 Item 5)
      const DT = transpose(D);
      const DDT = matMul(D, DT);
      const DTD = matMul(DT, D);
      let err1 = 0;
      let err2 = 0;
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          const id = i === j ? 1 : 0;
          err1 = Math.max(err1, Math.abs(DDT[i][j] - id));
          err2 = Math.max(err2, Math.abs(DTD[i][j] - id));
        }
      }
      const rowNormSq = D[ak][0] ** 2 + D[ak][1] ** 2 + D[ak][2] ** 2;
      const colNormSq = D[0][aK] ** 2 + D[1][aK] ** 2 + D[2][aK] ** 2;
      const det =
        D[0][0] * (D[1][1] * D[2][2] - D[1][2] * D[2][1]) -
        D[0][1] * (D[1][0] * D[2][2] - D[1][2] * D[2][0]) +
        D[0][2] * (D[1][0] * D[2][1] - D[1][1] * D[2][0]);

      proofBar.textContent = `正交律实时校验：max|δδᵀ − I| = ${err1.toExponential(1)} ｜ max|δᵀδ − I| = ${err2.toExponential(1)} ｜ 第 ${ak + 1} 行平方和 = ${rowNormSq.toFixed(3)} ｜ 第 ${aK + 1} 列平方和 = ${colNormSq.toFixed(3)} ｜ det(δ) = ${det.toFixed(3)}`;
    }

    function updateSelectionOnly() {
      updateMatrices();
      draw();
    }

    function update() {
      presetBtns.forEach(({ btn, preset }) => {
        btn.classList.toggle(
          "is-active",
          state.rz === preset.rz && state.ry === preset.ry && state.rx === preset.rx
        );
      });
      updateMatrices();
      draw();
    }

    attachOrbitDrag(
      canvas,
      () => state.cam,
      (c) => {
        state.cam = c;
      },
      draw
    );

    const ro = new ResizeObserver(() => draw());
    ro.observe(canvasCol);
    update();
  }

  // =========================================================================
  // Widget 2: Dual Synchronized 3D Vector Decomposition & Basis Expansion Lab
  // =========================================================================
  function mountVectorDecompLab(container) {
    const state = {
      rz: 35,
      ry: 20,
      rx: 25,
      U: [1.8, 1.4, 1.2],
      mode: "free", // "free" | "I1" | "I2" | "I3"
      autoRotate: false,
      cam: { azim: 0.72, elev: 0.42 },
    };
    let rafId = 0;
    let lastTs = 0;

    const root = document.createElement("div");
    root.className = "lab-root";

    // Toolbar
    const toolbar = document.createElement("div");
    toolbar.className = "lab-toolbar";
    const modeDefs = [
      { id: "free", label: "自由矢量 u" },
      { id: "I1", label: "只看基矢 I₁" },
      { id: "I2", label: "只看基矢 I₂" },
      { id: "I3", label: "只看基矢 I₃" },
    ];
    const modeBtns = modeDefs.map((m) => {
      const b = makeButton(m.label, () => {
        state.mode = m.id;
        if (m.id === "I1") state.U = [1, 0, 0];
        else if (m.id === "I2") state.U = [0, 1, 0];
        else if (m.id === "I3") state.U = [0, 0, 1];
        syncVectorSliders();
        update();
      });
      return { id: m.id, btn: b };
    });
    modeBtns.forEach(({ btn }) => toolbar.append(btn));

    const autoBtn = makeButton("自动旋转坐标系", () => {
      state.autoRotate = !state.autoRotate;
      autoBtn.classList.toggle("is-active", state.autoRotate);
      if (state.autoRotate) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    const resetBtn = makeButton("重置", () => {
      state.autoRotate = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      autoBtn.classList.remove("is-active");
      state.rz = 35;
      state.ry = 20;
      state.rx = 25;
      state.U = [1.8, 1.4, 1.2];
      state.mode = "free";
      state.cam = { azim: 0.72, elev: 0.42 };
      sRz.setValue(35);
      sRy.setValue(20);
      sRx.setValue(25);
      syncVectorSliders();
      update();
    });
    resetBtn.classList.add("lab-btn-ghost");
    toolbar.append(autoBtn, resetBtn);
    root.append(toolbar);

    // Dual synchronized 3D canvases
    const dual = document.createElement("div");
    dual.className = "lab-dual-canvas";

    function makeCanvasCard(titleText) {
      const card = document.createElement("div");
      card.className = "lab-canvas-wrap";
      const cap = document.createElement("div");
      cap.className = "lab-canvas-cap";
      cap.textContent = titleText;
      const cvs = document.createElement("canvas");
      cvs.className = "lab-canvas";
      card.append(cap, cvs);
      return { card, canvas: cvs };
    }

    const leftBox = makeCanvasCard("参考构形 B：u = U_K I_K");
    const rightBox = makeCanvasCard("当前构形 b：u = u_k i_k");
    dual.append(leftBox.card, rightBox.card);
    root.append(dual);

    const hint = document.createElement("p");
    hint.className = "lab-hint";
    hint.textContent = "拖拽任意一侧画布，两套坐标系视角同步旋转 · 物理矢量 u 在空间中保持不变，改变坐标系仅改变它的分解分量";
    root.append(hint);

    // Sliders grid
    const ctrlGrid = document.createElement("div");
    ctrlGrid.className = "lab-ctrl-split";

    const vecGroup = document.createElement("div");
    vecGroup.className = "lab-sliders";
    const vecTitle = document.createElement("div");
    vecTitle.className = "lab-group-title";
    vecTitle.textContent = "空间矢量分量（参考系 U₁, U₂, U₃）";
    const sU1 = makeSlider("U₁", -2, 2, 0.1, state.U[0], "", (v) => {
      state.mode = "free";
      state.U[0] = v;
      update();
    });
    const sU2 = makeSlider("U₂", -2, 2, 0.1, state.U[1], "", (v) => {
      state.mode = "free";
      state.U[1] = v;
      update();
    });
    const sU3 = makeSlider("U₃", -2, 2, 0.1, state.U[2], "", (v) => {
      state.mode = "free";
      state.U[2] = v;
      update();
    });
    vecGroup.append(vecTitle, sU1.el, sU2.el, sU3.el);

    const rotGroup = document.createElement("div");
    rotGroup.className = "lab-sliders";
    const rotTitle = document.createElement("div");
    rotTitle.className = "lab-group-title";
    rotTitle.textContent = "当前坐标系旋转角（相对于参考系）";
    const sRz = makeSlider("绕 Z 轴 rz", -180, 180, 1, state.rz, "°", (v) => {
      state.rz = v;
      update();
    });
    const sRy = makeSlider("绕 Y 轴 ry", -90, 90, 1, state.ry, "°", (v) => {
      state.ry = v;
      update();
    });
    const sRx = makeSlider("绕 X 轴 rx", -180, 180, 1, state.rx, "°", (v) => {
      state.rx = v;
      update();
    });
    rotGroup.append(rotTitle, sRz.el, sRy.el, sRx.el);

    ctrlGrid.append(vecGroup, rotGroup);
    root.append(ctrlGrid);

    // Live equation strip
    const eqStrip = document.createElement("div");
    eqStrip.className = "lab-eq-strip";
    root.append(eqStrip);

    container.replaceChildren(root);

    function syncVectorSliders() {
      sU1.setValue(Number(state.U[0].toFixed(1)));
      sU2.setValue(Number(state.U[1].toFixed(1)));
      sU3.setValue(Number(state.U[2].toFixed(1)));
    }

    function drawBasisScene(canvas, basisVecs, basisLabels, coeffs, compPrefix, mainLabel) {
      const { ctx, w, h } = setupHiDPICanvas(canvas, 310);
      const vecLen = norm(state.U);
      const maxSpan = Math.max(1.25, vecLen * 0.92);
      const scale = Math.min(w, h) * (0.44 / maxSpan);
      drawUnitGrid(ctx, state.cam, w, h, scale, maxSpan * 0.9);

      // Faint unit coordinate axes
      for (let i = 0; i < 3; i++) {
        const axisTip = scaleVec(basisVecs[i], maxSpan * 0.86);
        drawArrow3D(ctx, state.cam, w, h, scale, [0, 0, 0], axisTip, "rgba(100,116,139,0.45)", 1.4, false);
        const lp = projectPoint(scaleVec(basisVecs[i], maxSpan * 0.96), state.cam, w, h, scale);
        drawLabelPill(ctx, lp.x, lp.y, basisLabels[i], "#475569", "rgba(255,255,255,0.85)");
      }

      // Tip-to-tail component arrows
      let cursor = [0, 0, 0];
      for (let i = 0; i < 3; i++) {
        const c = coeffs[i];
        if (Math.abs(c) < 0.02) continue;
        const stepVec = scaleVec(basisVecs[i], c);
        const next = addVec(cursor, stepVec);
        const seg = drawArrow3D(ctx, state.cam, w, h, scale, cursor, next, COMP_COLORS[i], 2.5, false);
        const sdx = seg.b.x - seg.a.x;
        const sdy = seg.b.y - seg.a.y;
        const slen = Math.hypot(sdx, sdy) || 1;
        const nx = -sdy / slen;
        const ny = sdx / slen;
        const mx = (seg.a.x + seg.b.x) * 0.5 + nx * 14;
        const my = (seg.a.y + seg.b.y) * 0.5 + ny * 14;
        drawLabelPill(
          ctx,
          mx,
          my,
          `${fmtPlain(c)}${basisLabels[i]}`,
          COMP_COLORS[i],
          "rgba(255,255,255,0.93)"
        );
        cursor = next;
      }

      // Main invariant physical vector u
      drawArrow3D(ctx, state.cam, w, h, scale, [0, 0, 0], state.U, "#111827", 3.4, false);
      const tip = projectPoint(scaleVec(state.U, 1.09), state.cam, w, h, scale);
      drawLabelPill(ctx, tip.x, tip.y, mainLabel, "#111827", "rgba(254,249,195,0.96)");
    }

    function drawAll() {
      const D = computeShifter(state.rx, state.ry, state.rz);
      const u = matVec(D, state.U);
      const mainLbl = state.mode === "free" ? "u" : REF_LABELS[Number(state.mode[1]) - 1];
      drawBasisScene(leftBox.canvas, REF_BASIS, REF_LABELS, state.U, "U", mainLbl);
      drawBasisScene(rightBox.canvas, D, CUR_LABELS, u, "u", mainLbl);
    }

    function updateReadout() {
      const D = computeShifter(state.rx, state.ry, state.rz);
      const u = matVec(D, state.U);
      const Uback = matVec(transpose(D), u);
      const magU = norm(state.U);
      const magu = norm(u);

      eqStrip.replaceChildren();

      const line1 = document.createElement("div");
      line1.className = "lab-eq-line";
      line1.textContent = `u = δ U  →  (u₁, u₂, u₃) = (${fmtPlain(u[0])}, ${fmtPlain(u[1])}, ${fmtPlain(u[2])})`;

      const line2 = document.createElement("div");
      line2.className = "lab-eq-line";
      line2.textContent = `U = δᵀ u  →  (U₁, U₂, U₃) = (${fmtPlain(Uback[0])}, ${fmtPlain(Uback[1])}, ${fmtPlain(Uback[2])})    ｜    模长不变性 |u| = |U| = ${magu.toFixed(3)}（参考系 ${magU.toFixed(3)}）`;

      eqStrip.append(line1, line2);

      if (state.mode !== "free") {
        const idx = Number(state.mode[1]) - 1;
        const line3 = document.createElement("div");
        line3.className = "lab-eq-line lab-eq-highlight";
        line3.textContent = `基矢展开：${REF_LABELS[idx]} = ${fmtPlain(u[0])} i₁ ${fmtSigned(u[1])} i₂ ${fmtSigned(u[2])} i₃（即转移矩阵 δ 的第 ${idx + 1} 列）`;
        eqStrip.append(line3);
      }
    }

    function update() {
      modeBtns.forEach(({ id, btn }) => btn.classList.toggle("is-active", state.mode === id));
      updateReadout();
      drawAll();
    }

    function tick(ts) {
      if (!state.autoRotate || !leftBox.canvas.isConnected) {
        state.autoRotate = false;
        rafId = 0;
        return;
      }
      if (lastTs) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        let next = state.rz + dt * 36;
        if (next > 180) next -= 360;
        state.rz = Math.round(next);
        sRz.setValue(state.rz);
        update();
      }
      lastTs = ts;
      rafId = requestAnimationFrame(tick);
    }

    attachOrbitDrag(
      leftBox.canvas,
      () => state.cam,
      (c) => {
        state.cam = c;
      },
      drawAll
    );
    attachOrbitDrag(
      rightBox.canvas,
      () => state.cam,
      (c) => {
        state.cam = c;
      },
      drawAll
    );

    const ro = new ResizeObserver(() => drawAll());
    ro.observe(dual);
    update();
  }

  // =========================================================================
  // Widget 3: 2D Material Derivative Laboratory (Eulerian vs Lagrangian)
  // =========================================================================
  function mountMaterialDerivativeLab(container) {
    const DOMAIN = { xMin: -0.1, xMax: 2.05, yMin: -0.1, yMax: 1.65 };
    const T_MIN = 0;
    const T_MAX = 1.2;

    const PRESETS = {
      crack: {
        label: "裂纹尖端损伤",
        t: 0.5,
        alpha: 1.0,
        vMag: 0.42,
        vAngle: -32,
        p0: [0.95, 0.92],
        tHit: 0.5,
        note: "裂纹尖端附近既发生随时间累积的局部损伤 (∂φ/∂t ≠ 0)，也因微元向右下方迁移穿过损伤梯度区而产生对流变化 (v·∇φ ≠ 0)。",
      },
      video: {
        label: "视频算例对账",
        t: 0.5,
        alpha: 1.0,
        vMag: 0.361,
        vAngle: -56,
        p0: [1.1, 0.85],
        tHit: 0.5,
        note: "精确复现配套动画算例：x₁=(1+0.2t)X₁, x₂=(1−0.3t)X₂，φ=0.20+0.15t+0.25x₁−0.20x₂；在 P₀(1.10, 0.85), t*=0.50 处，X_A=(1,1) 恰经过 P₀，0.150 + 0.110 = 0.260。",
      },
      steady: {
        label: "稳态非均匀场",
        t: 0.5,
        alpha: 0.0,
        vMag: 0.5,
        vAngle: -32,
        p0: [0.95, 0.92],
        tHit: 0.5,
        note: "稳态场中各固定空间点读数恒定 (∂φ/∂t = 0，时间历程蓝线水平)，但质点沿非均匀场运动仍使物质导数 Dφ/Dt = v·∇φ ≠ 0。",
      },
      cancel: {
        label: "对流相消零变化",
        t: 0.5,
        alpha: 1.0,
        vMag: 0.24,
        vAngle: 161,
        p0: [0.95, 0.92],
        tHit: 0.5,
        note: "固定点局部损伤正在上升 (∂φ/∂t = +0.220)，但质点恰向低损伤梯度方向迁移 (v·∇φ ≈ −0.220)，两者相消使随质点变化率 Dφ/Dt ≈ 0。",
      },
    };

    const state = {
      preset: "crack",
      t: PRESETS.crack.t,
      alpha: PRESETS.crack.alpha,
      vMag: PRESETS.crack.vMag,
      vAngle: PRESETS.crack.vAngle,
      p0: [...PRESETS.crack.p0],
      playing: false,
    };

    let rafId = 0;
    let lastTs = 0;

    // Color map tuned for scalar field heatmap: warm paper -> amber -> deep crimson
    function fieldColorRGB(val, minV, maxV) {
      const f = clamp((val - minV) / (maxV - minV), 0, 1);
      const stops = [
        [248, 250, 244],
        [222, 238, 224],
        [253, 224, 152],
        [239, 138, 72],
        [185, 28, 28],
      ];
      const scaled = f * (stops.length - 1);
      const idx = Math.min(stops.length - 2, Math.floor(scaled));
      const frac = scaled - idx;
      const c0 = stops[idx];
      const c1 = stops[idx + 1];
      return [
        Math.round(c0[0] + (c1[0] - c0[0]) * frac),
        Math.round(c0[1] + (c1[1] - c0[1]) * frac),
        Math.round(c0[2] + (c1[2] - c0[2]) * frac),
      ];
    }

    function evalField(x1, x2, t) {
      if (state.preset === "video") {
        const phi = 0.2 + 0.15 * state.alpha * t + 0.25 * x1 - 0.2 * x2;
        return { phi, dphiDt: 0.15 * state.alpha, grad: [0.25, -0.2] };
      }
      const dx = x1 - 1.15;
      const dy = x2 - 0.85;
      const g = 0.78 * Math.exp(-3.2 * (dx * dx + dy * dy));
      const phi = 0.1 + 0.22 * state.alpha * t + g;
      const dphiDt = 0.22 * state.alpha;
      const grad = [-6.4 * g * dx, -6.4 * g * dy];
      return { phi, dphiDt, grad };
    }

    function evalVelocityAt(x1, x2, t) {
      if (state.preset === "video") {
        return [(0.2 * x1) / (1 + 0.2 * t), (-0.3 * x2) / (1 - 0.3 * t)];
      }
      const rad = state.vAngle * DEG;
      return [state.vMag * Math.cos(rad), state.vMag * Math.sin(rad)];
    }

    function getReferenceLabel() {
      const tHit = PRESETS[state.preset].tHit;
      const [px, py] = state.p0;
      if (state.preset === "video") {
        return [px / (1 + 0.2 * tHit), py / (1 - 0.3 * tHit)];
      }
      const [vx, vy] = evalVelocityAt(px, py, tHit);
      return [px - vx * tHit, py - vy * tHit];
    }

    function evalParticlePos(tau, Xref) {
      if (state.preset === "video") {
        return [(1 + 0.2 * tau) * Xref[0], (1 - 0.3 * tau) * Xref[1]];
      }
      const [vx, vy] = evalVelocityAt(state.p0[0], state.p0[1], tau);
      return [Xref[0] + vx * tau, Xref[1] + vy * tau];
    }

    // Build root DOM
    const root = document.createElement("div");
    root.className = "lab-root";

    const toolbar = document.createElement("div");
    toolbar.className = "lab-toolbar";
    const presetBtns = {};
    for (const [key, cfg] of Object.entries(PRESETS)) {
      const btn = makeButton(cfg.label, () => applyPreset(key));
      presetBtns[key] = btn;
      toolbar.append(btn);
    }
    const playBtn = makeButton("播放动画", () => {
      state.playing = !state.playing;
      playBtn.textContent = state.playing ? "暂停动画" : "播放动画";
      playBtn.classList.toggle("is-active", state.playing);
      if (state.playing) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });
    const resetBtn = makeButton("重置", () => applyPreset(state.preset));
    resetBtn.classList.add("lab-btn-ghost");
    toolbar.append(playBtn, resetBtn);

    const grid = document.createElement("div");
    grid.className = "lab-grid";

    // Left panel: 2D scalar field + vectors + particles
    const fieldWrap = document.createElement("div");
    fieldWrap.className = "lab-canvas-wrap";
    const fieldCap = document.createElement("div");
    fieldCap.className = "lab-canvas-cap";
    fieldCap.textContent = "二维标量场 φ(x,t)：固定点 P₀（蓝十字）与运动质点 A(t)（橙点）";
    const fieldCanvas = document.createElement("canvas");
    fieldCanvas.className = "lab-canvas";
    fieldCanvas.style.cursor = "crosshair";
    const fieldHint = document.createElement("p");
    fieldHint.className = "lab-hint";
    fieldHint.textContent = "点击或拖动场内任意位置可移动空间观察点 P₀；紫箭为空间梯度 ∇φ，绿箭为速度 v。";
    fieldWrap.append(fieldCap, fieldCanvas, fieldHint);

    // Right panel: sliders + decomposition bars + mini time-series chart
    const ctrlCol = document.createElement("div");
    ctrlCol.className = "lab-ctrl-col";

    const sliderBox = document.createElement("div");
    sliderBox.className = "lab-sliders";
    const sliderTitle = document.createElement("div");
    sliderTitle.className = "lab-group-title";
    sliderTitle.textContent = "时间、场变化与质点速度调节";

    const sTime = makeSlider("时间 t", T_MIN, T_MAX, 0.02, state.t, " s", (v) => {
      state.t = v;
      update();
    });
    const sAlpha = makeSlider("局部增长 α", 0, 1.5, 0.05, state.alpha, "", (v) => {
      state.alpha = v;
      update();
    });
    const sVmag = makeSlider("速度大小 |v|", 0, 0.9, 0.02, state.vMag, "", (v) => {
      state.vMag = v;
      update();
    });
    const sVang = makeSlider("速度角 θ_v", -180, 180, 1, state.vAngle, "°", (v) => {
      state.vAngle = v;
      update();
    });
    sliderBox.append(sliderTitle, sTime.el, sAlpha.el, sVmag.el, sVang.el);

    const barCard = document.createElement("div");
    barCard.className = "lab-matrix-card";
    const barTitle = document.createElement("div");
    barTitle.className = "lab-matrix-title";
    barTitle.textContent = "物质导数三项对比（局部变化 + 对流变化 = 总变化）";
    const barsWrap = document.createElement("div");
    barsWrap.className = "md-bars";

    function createBarRow(labelText, color) {
      const row = document.createElement("div");
      row.className = "md-bar-row";
      const lbl = document.createElement("span");
      lbl.className = "md-bar-label";
      lbl.textContent = labelText;
      const track = document.createElement("div");
      track.className = "md-bar-track";
      const zero = document.createElement("span");
      zero.className = "md-bar-zero";
      const fill = document.createElement("span");
      fill.className = "md-bar-fill";
      fill.style.backgroundColor = color;
      track.append(zero, fill);
      const val = document.createElement("span");
      val.className = "md-bar-val";
      row.append(lbl, track, val);
      barsWrap.append(row);
      return { fill, val };
    }

    const barLocal = createBarRow("局部项 ∂φ/∂t", "#2563eb");
    const barConv = createBarRow("对流项 v·∇φ", "#d97706");
    const barMat = createBarRow("物质导数 Dφ/Dt", "#b42318");
    barCard.append(barTitle, barsWrap);

    const chartCard = document.createElement("div");
    chartCard.className = "lab-matrix-card";
    const chartTitle = document.createElement("div");
    chartTitle.className = "lab-matrix-title";
    chartTitle.textContent = "时间历程：蓝实线 φ(P₀,τ) vs 橙虚线 φ(x_A(τ),τ)";
    const chartCanvas = document.createElement("canvas");
    chartCanvas.className = "md-chart-canvas";
    chartCard.append(chartTitle, chartCanvas);

    ctrlCol.append(sliderBox, barCard, chartCard);
    grid.append(fieldWrap, ctrlCol);

    const eqStrip = document.createElement("div");
    eqStrip.className = "lab-eq-strip";
    const proofBar = document.createElement("div");
    proofBar.className = "lab-proof-bar";

    root.append(toolbar, grid, eqStrip, proofBar);
    container.replaceChildren(root);

    // Offscreen low-res buffer for smooth heatmap rendering
    const hmBuf = document.createElement("canvas");
    hmBuf.width = 96;
    hmBuf.height = 76;
    const hmCtx = hmBuf.getContext("2d");

    function drawArrow2D(ctx, x0, y0, x1, y1, color, width) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      if (len < 3) return;
      const headLen = Math.min(10, Math.max(5, len * 0.25));
      const ang = Math.atan2(dy, dx);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width || 2.3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1 - (dx / len) * headLen * 0.65, y1 - (dy / len) * headLen * 0.65);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - headLen * Math.cos(ang - 0.38), y1 - headLen * Math.sin(ang - 0.38));
      ctx.lineTo(x1 - headLen * Math.cos(ang + 0.38), y1 - headLen * Math.sin(ang + 0.38));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function getPlotBox(w, h) {
      const padL = 38;
      const padR = 14;
      const padT = 14;
      const padB = 28;
      const availW = Math.max(80, w - padL - padR);
      const availH = Math.max(80, h - padT - padB);
      const domW = DOMAIN.xMax - DOMAIN.xMin;
      const domH = DOMAIN.yMax - DOMAIN.yMin;
      const scale = Math.min(availW / domW, availH / domH);
      const plotW = domW * scale;
      const plotH = domH * scale;
      const x0 = padL + (availW - plotW) * 0.5;
      const y0 = padT + (availH - plotH) * 0.5;
      return {
        x0,
        y0,
        plotW,
        plotH,
        scale,
        toPx: (x, y) => [
          x0 + ((x - DOMAIN.xMin) / domW) * plotW,
          y0 + plotH - ((y - DOMAIN.yMin) / domH) * plotH,
        ],
        toWorld: (px, py) => [
          DOMAIN.xMin + ((px - x0) / plotW) * domW,
          DOMAIN.yMin + ((y0 + plotH - py) / plotH) * domH,
        ],
      };
    }

    let latestBox = null;

    function drawFieldCanvas() {
      const { ctx, w, h } = setupHiDPICanvas(fieldCanvas, 310);
      const box = getPlotBox(w, h);
      latestBox = box;

      // Render smooth scalar heatmap into hmBuf
      const minV = 0.05;
      const maxV = state.preset === "video" ? 0.95 : 1.15;
      const img = hmCtx.createImageData(hmBuf.width, hmBuf.height);
      const d = img.data;
      for (let py = 0; py < hmBuf.height; py++) {
        const yWorld = DOMAIN.yMax - (py / (hmBuf.height - 1)) * (DOMAIN.yMax - DOMAIN.yMin);
        for (let px = 0; px < hmBuf.width; px++) {
          const xWorld = DOMAIN.xMin + (px / (hmBuf.width - 1)) * (DOMAIN.xMax - DOMAIN.xMin);
          const { phi } = evalField(xWorld, yWorld, state.t);
          const [r, g, b] = fieldColorRGB(phi, minV, maxV);
          const off = (py * hmBuf.width + px) * 4;
          d[off] = r;
          d[off + 1] = g;
          d[off + 2] = b;
          d[off + 3] = 235;
        }
      }
      hmCtx.putImageData(img, 0, 0);
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(hmBuf, box.x0, box.y0, box.plotW, box.plotH);
      ctx.strokeStyle = "#b7c7b5";
      ctx.lineWidth = 1;
      ctx.strokeRect(box.x0, box.y0, box.plotW, box.plotH);
      ctx.restore();

      // Axis ticks
      ctx.save();
      ctx.fillStyle = "#5a6c5e";
      ctx.font = "600 10.5px ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (const tx of [0, 0.5, 1.0, 1.5, 2.0]) {
        const [px] = box.toPx(tx, DOMAIN.yMin);
        ctx.fillText(tx.toFixed(1), px, box.y0 + box.plotH + 5);
      }
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (const ty of [0, 0.5, 1.0, 1.5]) {
        const [, py] = box.toPx(DOMAIN.xMin, ty);
        ctx.fillText(ty.toFixed(1), box.x0 - 5, py);
      }
      ctx.restore();

      // Specimen / crack geometry overlay
      if (state.preset === "video") {
        // Dashed reference rectangle [0,1.4]x[0,1.4]
        const [rx0, ry1] = box.toPx(0, 1.4);
        const [rx1, ry0] = box.toPx(1.4, 0);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = "rgba(55, 65, 81, 0.55)";
        ctx.lineWidth = 1.4;
        ctx.strokeRect(rx0, ry1, rx1 - rx0, ry0 - ry1);
        // Solid deformed rectangle
        const curW = 1.4 * (1 + 0.2 * state.t);
        const curH = 1.4 * (1 - 0.3 * state.t);
        const [cx0, cy1] = box.toPx(0, curH);
        const [cx1, cy0] = box.toPx(curW, 0);
        ctx.setLineDash([]);
        ctx.strokeStyle = "#16503a";
        ctx.lineWidth = 2;
        ctx.strokeRect(cx0, cy1, cx1 - cx0, cy0 - cy1);
        ctx.restore();
      } else {
        // Crack tip marker & stylized microcrack notch around (1.15, 0.85)
        const [tx, ty] = box.toPx(1.15, 0.85);
        const [nx0, ny0] = box.toPx(1.15, 0.85);
        const [nx1, ny1] = box.toPx(1.42, 0.93);
        const [nx2, ny2] = box.toPx(1.75, 0.85);
        ctx.save();
        ctx.strokeStyle = "rgba(127, 29, 29, 0.72)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(nx0, ny0);
        ctx.lineTo(nx1, ny1);
        ctx.lineTo(nx2, ny2);
        ctx.stroke();
        ctx.fillStyle = "#991b1b";
        ctx.beginPath();
        ctx.arc(tx, ty, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const Xref = getReferenceLabel();
      // Particle trajectory X_A(tau) across [0, T_MAX]
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "#c2410c";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const tau = T_MIN + (i / 24) * (T_MAX - T_MIN);
        const [ax, ay] = evalParticlePos(tau, Xref);
        const [px, py] = box.toPx(ax, ay);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Vectors at P0
      const [p0x, p0y] = state.p0;
      const [p0Px, p0Py] = box.toPx(p0x, p0y);
      const { grad } = evalField(p0x, p0y, state.t);
      const vel = evalVelocityAt(p0x, p0y, state.t);

      const vecScale = box.scale * 0.48;
      const gEnd = [p0Px + grad[0] * vecScale, p0Py - grad[1] * vecScale];
      const vEnd = [p0Px + vel[0] * vecScale * 1.45, p0Py - vel[1] * vecScale * 1.45];
      drawArrow2D(ctx, p0Px, p0Py, gEnd[0], gEnd[1], "#9333ea", 2.4);
      drawArrow2D(ctx, p0Px, p0Py, vEnd[0], vEnd[1], "#15803d", 2.5);
      if (Math.hypot(gEnd[0] - p0Px, gEnd[1] - p0Py) > 12) {
        drawLabelPill(ctx, gEnd[0], gEnd[1] - 12, "∇φ", "#7e22ce", "rgba(250,245,255,0.94)");
      }
      if (Math.hypot(vEnd[0] - p0Px, vEnd[1] - p0Py) > 12) {
        drawLabelPill(ctx, vEnd[0], vEnd[1] + 13, "v", "#15803d", "rgba(240,253,244,0.94)");
      }

      // Fixed Eulerian point P0 (blue crosshair)
      ctx.save();
      ctx.strokeStyle = "#1d4ed8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p0Px, p0Py, 8, 0, Math.PI * 2);
      ctx.moveTo(p0Px - 12, p0Py);
      ctx.lineTo(p0Px + 12, p0Py);
      ctx.moveTo(p0Px, p0Py - 12);
      ctx.lineTo(p0Px, p0Py + 12);
      ctx.stroke();
      ctx.restore();
      drawLabelPill(ctx, p0Px - 28, p0Py - 18, "P₀", "#1d4ed8", "rgba(239,246,255,0.94)");

      // Moving Lagrangian particle A(t) (orange solid circle)
      const [ax, ay] = evalParticlePos(state.t, Xref);
      const [aPx, aPy] = box.toPx(ax, ay);
      ctx.save();
      ctx.fillStyle = "#ea580c";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(aPx, aPy, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      drawLabelPill(ctx, aPx + 26, aPy - 16, "A(t)", "#c2410c", "rgba(255,247,237,0.95)");
    }

    function drawTimeChart(Xref) {
      const { ctx, w, h } = setupHiDPICanvas(chartCanvas, 150);
      const padL = 36;
      const padR = 12;
      const padT = 14;
      const padB = 22;
      const plotW = Math.max(60, w - padL - padR);
      const plotH = Math.max(40, h - padT - padB);

      const n = 48;
      const eulPts = [];
      const lagPts = [];
      let minPhi = Infinity;
      let maxPhi = -Infinity;
      for (let i = 0; i <= n; i++) {
        const tau = T_MIN + (i / n) * (T_MAX - T_MIN);
        const eVal = evalField(state.p0[0], state.p0[1], tau).phi;
        const [ax, ay] = evalParticlePos(tau, Xref);
        const lVal = evalField(ax, ay, tau).phi;
        eulPts.push([tau, eVal]);
        lagPts.push([tau, lVal]);
        minPhi = Math.min(minPhi, eVal, lVal);
        maxPhi = Math.max(maxPhi, eVal, lVal);
      }
      const span = Math.max(0.18, maxPhi - minPhi);
      minPhi -= span * 0.14;
      maxPhi += span * 0.14;

      const mapX = (tau) => padL + ((tau - T_MIN) / (T_MAX - T_MIN)) * plotW;
      const mapY = (phi) => padT + plotH - ((phi - minPhi) / (maxPhi - minPhi)) * plotH;

      // Grid & axes
      ctx.save();
      ctx.strokeStyle = "#e3ece0";
      ctx.lineWidth = 1;
      ctx.strokeRect(padL, padT, plotW, plotH);
      ctx.fillStyle = "#5a6c5e";
      ctx.font = "600 10px ui-monospace, monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(maxPhi.toFixed(2), padL - 4, padT + 4);
      ctx.fillText(minPhi.toFixed(2), padL - 4, padT + plotH - 2);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (const tt of [0, 0.5, 1.0]) {
        ctx.fillText(`${tt.toFixed(1)}s`, mapX(tt), padT + plotH + 4);
      }
      ctx.restore();

      // Current time vertical cursor
      const curX = mapX(state.t);
      ctx.save();
      ctx.strokeStyle = "#16a34a";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(curX, padT);
      ctx.lineTo(curX, padT + plotH);
      ctx.stroke();
      ctx.restore();

      // Eulerian curve (blue solid)
      ctx.save();
      ctx.strokeStyle = "#1d4ed8";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      eulPts.forEach(([tau, phi], i) => {
        const px = mapX(tau);
        const py = mapY(phi);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();

      // Lagrangian curve (orange dashed)
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "#ea580c";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      lagPts.forEach(([tau, phi], i) => {
        const px = mapX(tau);
        const py = mapY(phi);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      ctx.restore();

      // Coincidence point tHit marker
      const tHit = PRESETS[state.preset].tHit;
      const phiHit = evalField(state.p0[0], state.p0[1], tHit).phi;
      ctx.save();
      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.arc(mapX(tHit), mapY(phiHit), 3.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function setBar(bar, value, maxAbs) {
      const frac = clamp(Math.abs(value) / maxAbs, 0, 0.5) * 100;
      if (value >= 0) {
        bar.fill.style.left = "50%";
        bar.fill.style.width = `${frac.toFixed(1)}%`;
      } else {
        bar.fill.style.left = `${(50 - frac).toFixed(1)}%`;
        bar.fill.style.width = `${frac.toFixed(1)}%`;
      }
      bar.val.textContent = fmtSigned(value);
    }

    function update() {
      for (const [k, btn] of Object.entries(presetBtns)) {
        btn.classList.toggle("is-active", state.preset === k);
      }
      const isVideo = state.preset === "video";
      sVmag.input.disabled = isVideo;
      sVang.input.disabled = isVideo;

      const [px, py] = state.p0;
      const Xref = getReferenceLabel();
      const [ax, ay] = evalParticlePos(state.t, Xref);
      const { dphiDt, grad } = evalField(px, py, state.t);
      const vel = evalVelocityAt(px, py, state.t);

      if (isVideo) {
        const vNorm = Math.hypot(vel[0], vel[1]);
        const vDeg = Math.round(Math.atan2(vel[1], vel[0]) / DEG);
        sVmag.setValue(vNorm.toFixed(3));
        sVang.setValue(vDeg);
      }

      const conv = vel[0] * grad[0] + vel[1] * grad[1];
      const matDeriv = dphiDt + conv;

      // Central difference along tracked particle at t = tHit (when particle passes P0)
      const tHit = PRESETS[state.preset].tHit;
      const eps = 1e-4;
      const pPlus = evalParticlePos(tHit + eps, Xref);
      const pMinus = evalParticlePos(tHit - eps, Xref);
      const numTot =
        (evalField(pPlus[0], pPlus[1], tHit + eps).phi -
          evalField(pMinus[0], pMinus[1], tHit - eps).phi) /
        (2 * eps);

      const scaleMax = Math.max(0.35, Math.abs(dphiDt), Math.abs(conv), Math.abs(matDeriv)) * 1.15;
      setBar(barLocal, dphiDt, scaleMax);
      setBar(barConv, conv, scaleMax);
      setBar(barMat, matDeriv, scaleMax);

      eqStrip.replaceChildren();
      const l1 = document.createElement("div");
      l1.textContent = `空间点 P₀ = (${px.toFixed(2)}, ${py.toFixed(2)})  |  质点参考标签 X_A = (${Xref[0].toFixed(2)}, ${Xref[1].toFixed(2)})  |  当前位置 A(${state.t.toFixed(2)}) = (${ax.toFixed(2)}, ${ay.toFixed(2)})`;
      const l2 = document.createElement("div");
      l2.textContent = `速度 v = (${fmtPlain(vel[0])}, ${fmtPlain(vel[1])})  ·  空间梯度 ∇φ = (${fmtPlain(grad[0])}, ${fmtPlain(grad[1])})  ⇒  对流项 v·∇φ = ${fmtSigned(conv)}`;
      const l3 = document.createElement("div");
      l3.className = "lab-eq-highlight";
      l3.textContent = `链式法则对账：Dφ/Dt = ∂φ/∂t + v·∇φ = ${fmtPlain(dphiDt)} ${fmtSigned(conv)} = ${fmtPlain(matDeriv)}   |   t=${tHit.toFixed(2)}s 数值全导数 dφ_A/dt ≈ ${fmtPlain(numTot)}`;
      eqStrip.append(l1, l2, l3);

      proofBar.textContent = PRESETS[state.preset].note;
      drawFieldCanvas();
      drawTimeChart(Xref);
    }

    function applyPreset(key) {
      const cfg = PRESETS[key];
      state.preset = key;
      state.t = cfg.t;
      state.alpha = cfg.alpha;
      state.vMag = cfg.vMag;
      state.vAngle = cfg.vAngle;
      state.p0 = [...cfg.p0];
      sTime.setValue(state.t);
      sAlpha.setValue(state.alpha);
      sVmag.setValue(state.vMag);
      sVang.setValue(state.vAngle);
      update();
    }

    function tick(ts) {
      if (!state.playing || !fieldCanvas.isConnected) {
        state.playing = false;
        playBtn.textContent = "播放动画";
        playBtn.classList.remove("is-active");
        rafId = 0;
        return;
      }
      if (lastTs) {
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        let nextT = state.t + dt * 0.42;
        if (nextT > T_MAX) nextT = T_MIN;
        state.t = Number(nextT.toFixed(2));
        sTime.setValue(state.t);
        update();
      }
      lastTs = ts;
      rafId = requestAnimationFrame(tick);
    }

    let draggingProbe = false;
    function moveProbeFromPointer(e) {
      if (!latestBox) return;
      const rect = fieldCanvas.getBoundingClientRect();
      const [wx, wy] = latestBox.toWorld(e.clientX - rect.left, e.clientY - rect.top);
      state.p0 = [clamp(wx, 0.1, 1.9), clamp(wy, 0.1, 1.5)];
      update();
    }

    fieldCanvas.addEventListener("pointerdown", (e) => {
      draggingProbe = true;
      fieldCanvas.setPointerCapture(e.pointerId);
      moveProbeFromPointer(e);
    });
    fieldCanvas.addEventListener("pointermove", (e) => {
      if (draggingProbe) moveProbeFromPointer(e);
    });
    const endDrag = () => {
      draggingProbe = false;
    };
    fieldCanvas.addEventListener("pointerup", endDrag);
    fieldCanvas.addEventListener("pointercancel", endDrag);

    const ro = new ResizeObserver(() => {
      drawFieldCanvas();
      drawTimeChart(getReferenceLabel());
    });
    ro.observe(grid);
    update();
  }

  // =========================================================================
  // Widget 4: 2D Deformation Geometry Laboratory (Eq. 2-13)
  // =========================================================================
  function mountDeformationGeomLab(container) {
    const DOMAIN = { xMin: -0.55, xMax: 5.15, yMin: -1.15, yMax: 2.55 };

    const PRESETS = {
      fig23: {
        label: "经典图 2-3",
        theta: 25,
        D: [2.6, 0.35],
        gamma: 0.65,
        X: [0.65, 0.7],
        Xp: [0.95, 1.35],
        U: [2.85, 0.55],
        note: "复现图 2-3：初始构形 B（原点 O）与现时构形 b（原点 o）既存在原点偏移 d，又存在坐标轴夹角 θ；蓝框与三组红框严格满足式 (2-13)。",
      },
      rigid: {
        label: "纯刚体平动",
        theta: 20,
        D: [2.4, 0.3],
        gamma: 0.0,
        X: [0.65, 0.7],
        Xp: [0.95, 1.35],
        U: [2.75, 0.45],
        note: "纯刚体平动：全体质点位移完全相同，虽然 u_k ≠ 0、U_K ≠ 0，但微线元变形量为零（dx = dX，du_k = dU_K = 0，伸长比 λ = 1.000）。",
      },
      offset: {
        label: "移动原点 o 对比",
        theta: 25,
        D: [3.4, -0.5],
        gamma: 0.65,
        X: [0.65, 0.7],
        Xp: [0.95, 1.35],
        U: [3.45, -0.05],
        note: "移动现时系原点 o 并平动试样：x_k、u_k、U_K 与 D_K 均明显改变，但相对微线元 dx_k 与相对位移微分 du_k、dU_K 严格保持不变（因为 dd = 0）。",
      },
      coincident: {
        label: "两系重合简化",
        theta: 0,
        D: [0.0, 0.0],
        gamma: 0.5,
        X: [0.65, 0.7],
        Xp: [0.95, 1.35],
        U: [2.35, 0.3],
        note: "两坐标系完全重合（θ = 0°, d = 0）：转移张量 δ_{kK} = I，式 (2-13) 退化为我们最熟悉的直角坐标直接相减 u_k = U_K = x_k − X_k。",
      },
    };

    const state = {
      preset: "fig23",
      theta: PRESETS.fig23.theta,
      D: [...PRESETS.fig23.D],
      gamma: PRESETS.fig23.gamma,
      X: [...PRESETS.fig23.X],
      Xp: [...PRESETS.fig23.Xp],
      U: [...PRESETS.fig23.U],
      dxOverride: null,
    };

    function getDelta() {
      const th = state.theta * DEG;
      const c = Math.cos(th);
      const s = Math.sin(th);
      return [
        [c, s],
        [-s, c],
      ];
    }

    function mul2(M, v) {
      return [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];
    }

    function mul2T(M, v) {
      return [M[0][0] * v[0] + M[1][0] * v[1], M[0][1] * v[0] + M[1][1] * v[1]];
    }

    function applyDeformMap(dX) {
      const g = state.gamma;
      const F00 = 1 + 0.35 * g;
      const F01 = 0.55 * g;
      const F10 = 0.15 * g;
      const F11 = 1 + 0.25 * g;
      return [F00 * dX[0] + F01 * dX[1], F10 * dX[0] + F11 * dX[1]];
    }

    function computeGeometry() {
      const delta = getDelta();
      const dX = [state.Xp[0] - state.X[0], state.Xp[1] - state.X[1]];
      const dxRef = state.dxOverride ? [...state.dxOverride] : applyDeformMap(dX);
      const Px = [state.X[0] + state.U[0], state.X[1] + state.U[1]];
      const Pxp = [Px[0] + dxRef[0], Px[1] + dxRef[1]];

      // Global vectors measured from current origin o = D
      const xRefFromO = [Px[0] - state.D[0], Px[1] - state.D[1]];
      const xCur = mul2(delta, xRefFromO);
      const dxCur = mul2(delta, dxRef);
      const dCur = mul2(delta, state.D);

      // Eq. (2-13) calculated literally via index definitions
      const XCurPart = mul2(delta, state.X);
      const uCur = [xCur[0] - XCurPart[0] + dCur[0], xCur[1] - XCurPart[1] + dCur[1]];

      const dXCurPart = mul2(delta, dX);
      const duCur = [dxCur[0] - dXCurPart[0], dxCur[1] - dXCurPart[1]];

      const xRefFromDelta = mul2T(delta, xCur);
      const URef = [
        xRefFromDelta[0] - state.X[0] + state.D[0],
        xRefFromDelta[1] - state.X[1] + state.D[1],
      ];

      const dxRefFromDelta = mul2T(delta, dxCur);
      const dURef = [dxRefFromDelta[0] - dX[0], dxRefFromDelta[1] - dX[1]];

      const duRef = [dxRef[0] - dX[0], dxRef[1] - dX[1]];
      const lenDX = Math.hypot(dX[0], dX[1]);
      const lenDx = Math.hypot(dxRef[0], dxRef[1]);
      const stretch = lenDX > 1e-6 ? lenDx / lenDX : 1;
      const angDX = Math.atan2(dX[1], dX[0]);
      const angDx = Math.atan2(dxRef[1], dxRef[0]);
      let dAng = (angDx - angDX) / DEG;
      if (dAng > 180) dAng -= 360;
      if (dAng < -180) dAng += 360;

      return {
        delta,
        dX,
        dxRef,
        duRef,
        Px,
        Pxp,
        xCur,
        dxCur,
        dCur,
        uCur,
        duCur,
        URef,
        dURef,
        lenDX,
        lenDx,
        stretch,
        dAng,
      };
    }

    // Build DOM
    const root = document.createElement("div");
    root.className = "lab-root";

    const toolbar = document.createElement("div");
    toolbar.className = "lab-toolbar";
    const presetBtns = {};
    for (const [key, cfg] of Object.entries(PRESETS)) {
      const btn = makeButton(cfg.label, () => applyPreset(key));
      presetBtns[key] = btn;
      toolbar.append(btn);
    }
    const resetBtn = makeButton("重置", () => applyPreset(state.preset));
    resetBtn.classList.add("lab-btn-ghost");
    toolbar.append(resetBtn);

    const grid = document.createElement("div");
    grid.className = "lab-grid";

    // Left panel: 2D dual-body deformation canvas
    const canvasWrap = document.createElement("div");
    canvasWrap.className = "lab-canvas-wrap";
    const canvasCap = document.createElement("div");
    canvasCap.className = "lab-canvas-cap";
    canvasCap.textContent = "图 2-3 交互构形：初始构形 B (O) → 现时构形 b (o) 与线元三角形";
    const canvas = document.createElement("canvas");
    canvas.className = "lab-canvas";
    canvas.style.cursor = "grab";
    const canvasHint = document.createElement("p");
    canvasHint.className = "lab-hint";
    canvasHint.textContent = "可直接拖动图上的质点 X、X′、x′ 或现时原点 o；右下角为微线元闭合三角形 dx = dX + du。";
    canvasWrap.append(canvasCap, canvas, canvasHint);

    // Right panel: sliders + delta matrix + Eq (2-13) 4-box comparison
    const ctrlCol = document.createElement("div");
    ctrlCol.className = "lab-ctrl-col";

    const sliderBox = document.createElement("div");
    sliderBox.className = "lab-sliders";
    const sliderTitle = document.createElement("div");
    sliderTitle.className = "lab-group-title";
    sliderTitle.textContent = "坐标系偏移、系间转角与微元变形调节";

    const sTheta = makeSlider("系间转角 θ", -90, 90, 1, state.theta, "°", (v) => {
      state.theta = v;
      update();
    });
    const sD1 = makeSlider("原点偏移 D₁", 0, 4.0, 0.05, state.D[0], "", (v) => {
      state.D[0] = v;
      update();
    });
    const sD2 = makeSlider("原点偏移 D₂", -1.5, 1.5, 0.05, state.D[1], "", (v) => {
      state.D[1] = v;
      update();
    });
    const sGamma = makeSlider("剪切/拉伸 γ", -0.6, 0.9, 0.02, state.gamma, "", (v) => {
      state.gamma = v;
      state.dxOverride = null;
      update();
    });
    sliderBox.append(sliderTitle, sTheta.el, sD1.el, sD2.el, sGamma.el);

    const deltaCard = document.createElement("div");
    deltaCard.className = "lab-matrix-card";
    const deltaTitle = document.createElement("div");
    deltaTitle.className = "lab-matrix-title";
    deltaTitle.textContent = "两点转移张量矩阵 δ_{kK} = i_k · I_K（2×2 平面正交矩阵）";
    const deltaVal = document.createElement("div");
    deltaVal.className = "lab-readout";
    deltaCard.append(deltaTitle, deltaVal);

    const eqGrid = document.createElement("div");
    eqGrid.className = "dg-eq-grid";

    function createEqCard(cls, headText, badgeText) {
      const card = document.createElement("div");
      card.className = `dg-eq-card ${cls}`;
      const head = document.createElement("div");
      head.className = "dg-eq-head";
      const lbl = document.createElement("span");
      lbl.textContent = headText;
      head.append(lbl);
      if (badgeText) {
        const b = document.createElement("span");
        b.className = "dg-eq-badge";
        b.textContent = badgeText;
        head.append(b);
      }
      const val = document.createElement("div");
      val.className = "dg-eq-val";
      card.append(head, val);
      eqGrid.append(card);
      return val;
    }

    const eqValUk = createEqCard("dg-eq-card-blue", "u_k = x_k − X_L δ_{kL} + d_k", "");
    const eqValDuk = createEqCard("dg-eq-card-red", "du_k = dx_k − δ_{kL} dX_L", "作业 · d 已消");
    const eqValUK = createEqCard("dg-eq-card-red", "U_K = x_k δ_{kK} − X_K + D_K", "作业");
    const eqValDUK = createEqCard("dg-eq-card-red", "dU_K = δ_{kK} dx_k − dX_K", "作业 · d 已消");

    ctrlCol.append(sliderBox, deltaCard, eqGrid);
    grid.append(canvasWrap, ctrlCol);

    const eqStrip = document.createElement("div");
    eqStrip.className = "lab-eq-strip";
    const proofBar = document.createElement("div");
    proofBar.className = "lab-proof-bar";

    root.append(toolbar, grid, eqStrip, proofBar);
    container.replaceChildren(root);

    function drawVec2D(ctx, x0, y0, x1, y1, color, width, dashed) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      const headLen = Math.min(10, Math.max(5, len * 0.24));
      const ang = Math.atan2(dy, dx);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width || 2.1;
      ctx.lineCap = "round";
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1 - (dx / len) * headLen * 0.6, y1 - (dy / len) * headLen * 0.6);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - headLen * Math.cos(ang - 0.38), y1 - headLen * Math.sin(ang - 0.38));
      ctx.lineTo(x1 - headLen * Math.cos(ang + 0.38), y1 - headLen * Math.sin(ang + 0.38));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function getTransform(w, h) {
      const pad = 16;
      const domW = DOMAIN.xMax - DOMAIN.xMin;
      const domH = DOMAIN.yMax - DOMAIN.yMin;
      const scale = Math.min((w - pad * 2) / domW, (h - pad * 2) / domH);
      const x0 = (w - domW * scale) * 0.5;
      const y0 = (h - domH * scale) * 0.5;
      return {
        scale,
        toPx: (wx, wy) => [x0 + (wx - DOMAIN.xMin) * scale, y0 + (DOMAIN.yMax - wy) * scale],
        toWorld: (px, py) => [DOMAIN.xMin + (px - x0) / scale, DOMAIN.yMax - (py - y0) / scale],
      };
    }

    let lastGeom = null;
    let lastTf = null;

    function drawBodyBlob(ctx, tf, cx, cy, rx, ry, rotRad, fill, stroke) {
      ctx.save();
      ctx.beginPath();
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wob = 1 + 0.08 * Math.cos(2 * a - 0.6) + 0.05 * Math.sin(3 * a);
        const lx = rx * wob * Math.cos(a);
        const ly = ry * wob * Math.sin(a);
        const wx = cx + lx * Math.cos(rotRad) - ly * Math.sin(rotRad);
        const wy = cy + lx * Math.sin(rotRad) + ly * Math.cos(rotRad);
        const [px, py] = tf.toPx(wx, wy);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
    }

    function drawPointDot(ctx, px, py, fill, label, ox, oy) {
      ctx.save();
      ctx.fillStyle = fill;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(px, py, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      if (label) {
        drawLabelPill(ctx, px + (ox || 0), py + (oy || 0), label, fill, "rgba(255,255,255,0.92)");
      }
    }

    function drawScene() {
      const { ctx, w, h } = setupHiDPICanvas(canvas, 340);
      const tf = getTransform(w, h);
      const g = computeGeometry();
      lastGeom = g;
      lastTf = tf;

      // Subtle background grid
      ctx.save();
      ctx.strokeStyle = "#eef2ec";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= 5; gx++) {
        const [px0, py0] = tf.toPx(gx, DOMAIN.yMin);
        const [px1, py1] = tf.toPx(gx, DOMAIN.yMax);
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px1, py1);
        ctx.stroke();
      }
      for (let gy = -1; gy <= 2; gy++) {
        const [px0, py0] = tf.toPx(DOMAIN.xMin, gy);
        const [px1, py1] = tf.toPx(DOMAIN.xMax, gy);
        ctx.beginPath();
        ctx.moveTo(px0, py0);
        ctx.lineTo(px1, py1);
        ctx.stroke();
      }
      ctx.restore();

      // Reference body B & Current body b outlines
      const bCx = (state.X[0] + state.Xp[0]) * 0.5;
      const bCy = (state.X[1] + state.Xp[1]) * 0.5;
      drawBodyBlob(ctx, tf, bCx, bCy, 0.78, 0.92, -0.18, "rgba(37,99,235,0.06)", "rgba(37,99,235,0.45)");
      const cCx = (g.Px[0] + g.Pxp[0]) * 0.5;
      const cCy = (g.Px[1] + g.Pxp[1]) * 0.5;
      drawBodyBlob(
        ctx,
        tf,
        cCx,
        cCy,
        0.85 * (1 + 0.12 * state.gamma),
        0.96,
        state.theta * DEG * 0.45,
        "rgba(220,38,38,0.06)",
        "rgba(220,38,38,0.45)"
      );

      // Reference axes O-X_I, X_II
      const [Ox, Oy] = tf.toPx(0, 0);
      const [OX1, OY1] = tf.toPx(1.25, 0);
      const [OX2, OY2] = tf.toPx(0, 1.25);
      drawVec2D(ctx, Ox, Oy, OX1, OY1, "#1e3a8a", 1.7, false);
      drawVec2D(ctx, Ox, Oy, OX2, OY2, "#1e3a8a", 1.7, false);
      drawLabelPill(ctx, OX1 + 10, OY1 + 12, "X₁", "#1e3a8a", "rgba(239,246,255,0.92)");
      drawLabelPill(ctx, OX2 - 14, OY2 - 4, "X₂", "#1e3a8a", "rgba(239,246,255,0.92)");

      // Current axes o-x_1, x_2 rotated by theta
      const th = state.theta * DEG;
      const [ox, oy] = tf.toPx(state.D[0], state.D[1]);
      const [ox1, oy1] = tf.toPx(state.D[0] + 1.25 * Math.cos(th), state.D[1] + 1.25 * Math.sin(th));
      const [ox2, oy2] = tf.toPx(state.D[0] - 1.25 * Math.sin(th), state.D[1] + 1.25 * Math.cos(th));
      drawVec2D(ctx, ox, oy, ox1, oy1, "#7c2d12", 1.7, false);
      drawVec2D(ctx, ox, oy, ox2, oy2, "#7c2d12", 1.7, false);
      drawLabelPill(ctx, ox1 + 10, oy1 + 12, "x₁", "#7c2d12", "rgba(255,247,237,0.92)");
      drawLabelPill(ctx, ox2 - 12, oy2 - 8, "x₂", "#7c2d12", "rgba(255,247,237,0.92)");

      // Origin shift vector d = O -> o
      drawVec2D(ctx, Ox, Oy, ox, oy, "#64748b", 1.8, true);
      if (Math.hypot(ox - Ox, oy - Oy) > 20) {
        drawLabelPill(ctx, (Ox + ox) * 0.5, (Oy + oy) * 0.5 + 13, "d", "#475569", "rgba(248,250,252,0.95)");
      }

      // Position & line element vectors
      const [Xx, Xy] = tf.toPx(state.X[0], state.X[1]);
      const [Xpx, Xpy] = tf.toPx(state.Xp[0], state.Xp[1]);
      const [xx, xy] = tf.toPx(g.Px[0], g.Px[1]);
      const [xpx, xpy] = tf.toPx(g.Pxp[0], g.Pxp[1]);

      drawVec2D(ctx, Ox, Oy, Xx, Xy, "#2563eb", 1.9, false);
      drawVec2D(ctx, Xx, Xy, Xpx, Xpy, "#1d4ed8", 2.8, false);
      drawLabelPill(ctx, (Xx + Xpx) * 0.5 - 16, (Xy + Xpy) * 0.5, "dX", "#1d4ed8", "rgba(239,246,255,0.95)");

      drawVec2D(ctx, ox, oy, xx, xy, "#dc2626", 1.9, false);
      drawVec2D(ctx, xx, xy, xpx, xpy, "#b91c1c", 2.8, false);
      drawLabelPill(ctx, (xx + xpx) * 0.5 + 17, (xy + xpy) * 0.5, "dx", "#b91c1c", "rgba(254,242,242,0.95)");

      // Displacement u and u + du
      drawVec2D(ctx, Xx, Xy, xx, xy, "#15803d", 2.1, false);
      drawLabelPill(ctx, (Xx + xx) * 0.5, (Xy + xy) * 0.5 - 11, "u", "#15803d", "rgba(240,253,244,0.95)");
      drawVec2D(ctx, Xpx, Xpy, xpx, xpy, "#16a34a", 1.7, true);
      drawLabelPill(ctx, (Xpx + xpx) * 0.5, (Xpy + xpy) * 0.5 - 12, "u+du", "#15803d", "rgba(240,253,244,0.95)");

      // Points O, o, X, X', x, x'
      drawPointDot(ctx, Ox, Oy, "#1e3a8a", "O", -14, 12);
      drawPointDot(ctx, ox, oy, "#7c2d12", "o", 12, 13);
      drawPointDot(ctx, Xx, Xy, "#1d4ed8", "X", -15, 6);
      drawPointDot(ctx, Xpx, Xpy, "#1d4ed8", "X′", -15, -12);
      drawPointDot(ctx, xx, xy, "#b91c1c", "x", 15, 10);
      drawPointDot(ctx, xpx, xpy, "#b91c1c", "x′", 15, -12);

      // Inset box: dx = dX + du vector triangle (proving d cancels)
      const insW = 136;
      const insH = 100;
      const insX = w - insW - 10;
      const insY = h - insH - 10;
      ctx.save();
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.strokeStyle = "#c9d6c6";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(insX, insY, insW, insH, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#18291e";
      ctx.font = "700 10px ui-monospace, monospace";
      ctx.textAlign = "left";
      ctx.fillText("dx = dX + du（与 d 无关）", insX + 7, insY + 13);

      const pts = [
        [0, 0],
        g.dX,
        g.dxRef,
      ];
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const [px, py] of pts) {
        minX = Math.min(minX, px);
        maxX = Math.max(maxX, px);
        minY = Math.min(minY, py);
        maxY = Math.max(maxY, py);
      }
      const spanX = Math.max(0.4, maxX - minX);
      const spanY = Math.max(0.4, maxY - minY);
      const iScale = Math.min((insW - 26) / spanX, (insH - 34) / spanY);
      const cx0 = insX + insW * 0.5 - ((minX + maxX) * 0.5) * iScale;
      const cy0 = insY + 22 + (insH - 28) * 0.5 + ((minY + maxY) * 0.5) * iScale;
      const pO = [cx0, cy0];
      const pA = [cx0 + g.dX[0] * iScale, cy0 - g.dX[1] * iScale];
      const pB = [cx0 + g.dxRef[0] * iScale, cy0 - g.dxRef[1] * iScale];
      drawVec2D(ctx, pO[0], pO[1], pA[0], pA[1], "#1d4ed8", 2.1, false);
      drawVec2D(ctx, pA[0], pA[1], pB[0], pB[1], "#15803d", 2.0, false);
      drawVec2D(ctx, pO[0], pO[1], pB[0], pB[1], "#b91c1c", 2.1, false);
      ctx.restore();
    }

    function update() {
      for (const [k, btn] of Object.entries(presetBtns)) {
        btn.classList.toggle("is-active", state.preset === k);
      }
      const g = computeGeometry();

      deltaVal.textContent =
        `δ = [ ${fmtPlain(g.delta[0][0])},  ${fmtPlain(g.delta[0][1])} ;  ` +
        `${fmtPlain(g.delta[1][0])},  ${fmtPlain(g.delta[1][1])} ]   ` +
        `(θ = ${state.theta}°,  δ·δᵀ = I)`;

      eqValUk.textContent =
        `u₁ = ${fmtPlain(g.uCur[0])}  （${fmtPlain(g.xCur[0])} − (${fmtPlain(state.X[0] * g.delta[0][0] + state.X[1] * g.delta[0][1])}) + ${fmtPlain(g.dCur[0])}）\n` +
        `u₂ = ${fmtPlain(g.uCur[1])}`;
      eqValUk.style.whiteSpace = "pre-line";

      eqValDuk.textContent =
        `du₁ = ${fmtPlain(g.duCur[0])}  （dx₁ = ${fmtPlain(g.dxCur[0])}，δ₁_L dX_L = ${fmtPlain(g.dxCur[0] - g.duCur[0])}）\n` +
        `du₂ = ${fmtPlain(g.duCur[1])}`;
      eqValDuk.style.whiteSpace = "pre-line";

      eqValUK.textContent =
        `U₁ = ${fmtPlain(g.URef[0])}  （${fmtPlain(g.URef[0] + state.X[0] - state.D[0])} − ${fmtPlain(state.X[0])} + ${fmtPlain(state.D[0])}）\n` +
        `U₂ = ${fmtPlain(g.URef[1])}`;
      eqValUK.style.whiteSpace = "pre-line";

      eqValDUK.textContent =
        `dU₁ = ${fmtPlain(g.dURef[0])}  （${fmtPlain(g.dURef[0] + g.dX[0])} − ${fmtPlain(g.dX[0])}）\n` +
        `dU₂ = ${fmtPlain(g.dURef[1])}`;
      eqValDUK.style.whiteSpace = "pre-line";

      const magu = Math.hypot(g.uCur[0], g.uCur[1]);
      const magU = Math.hypot(g.URef[0], g.URef[1]);
      const magdu = Math.hypot(g.duCur[0], g.duCur[1]);
      const magdU = Math.hypot(g.dURef[0], g.dURef[1]);

      eqStrip.replaceChildren();
      const l1 = document.createElement("div");
      l1.textContent =
        `现时坐标 x = (${fmtPlain(g.xCur[0])}, ${fmtPlain(g.xCur[1])})   |   原点偏移 D = (${fmtPlain(state.D[0])}, ${fmtPlain(state.D[1])}) ↔ d = (${fmtPlain(g.dCur[0])}, ${fmtPlain(g.dCur[1])})`;
      const l2 = document.createElement("div");
      l2.textContent =
        `微线元长度：|dX| = ${g.lenDX.toFixed(3)}  →  |dx| = ${g.lenDx.toFixed(3)}   （伸长比 λ = ${g.stretch.toFixed(3)}，线元转角 Δψ = ${fmtSigned(g.dAng)}°）`;
      const l3 = document.createElement("div");
      l3.className = "lab-eq-highlight";
      l3.textContent =
        `双基底客观性验证：|u| = ${magu.toFixed(3)} = |U| = ${magU.toFixed(3)}   |   |du| = ${magdu.toFixed(3)} = |dU| = ${magdU.toFixed(3)}`;
      eqStrip.append(l1, l2, l3);

      proofBar.textContent = PRESETS[state.preset].note;
      drawScene();
    }

    function applyPreset(key) {
      const cfg = PRESETS[key];
      state.preset = key;
      state.theta = cfg.theta;
      state.D = [...cfg.D];
      state.gamma = cfg.gamma;
      state.X = [...cfg.X];
      state.Xp = [...cfg.Xp];
      state.U = [...cfg.U];
      state.dxOverride = null;
      sTheta.setValue(state.theta);
      sD1.setValue(state.D[0]);
      sD2.setValue(state.D[1]);
      sGamma.setValue(state.gamma);
      update();
    }

    // Drag handles for X, Xp, x', or current origin o
    let dragTarget = null;
    canvas.addEventListener("pointerdown", (e) => {
      if (!lastTf || !lastGeom) return;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const handles = [
        ["xp", ...lastTf.toPx(lastGeom.Pxp[0], lastGeom.Pxp[1])],
        ["Xp", ...lastTf.toPx(state.Xp[0], state.Xp[1])],
        ["X", ...lastTf.toPx(state.X[0], state.X[1])],
        ["o", ...lastTf.toPx(state.D[0], state.D[1])],
      ];
      let best = null;
      let bestDist = 20;
      for (const [id, hx, hy] of handles) {
        const d = Math.hypot(px - hx, py - hy);
        if (d < bestDist) {
          bestDist = d;
          best = id;
        }
      }
      if (best) {
        dragTarget = best;
        canvas.style.cursor = "grabbing";
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!dragTarget || !lastTf || !lastGeom) return;
      const rect = canvas.getBoundingClientRect();
      const [wx, wy] = lastTf.toWorld(e.clientX - rect.left, e.clientY - rect.top);
      const cw = clamp(wx, DOMAIN.xMin + 0.2, DOMAIN.xMax - 0.2);
      const ch = clamp(wy, DOMAIN.yMin + 0.2, DOMAIN.yMax - 0.2);
      if (dragTarget === "X") {
        state.X = [cw, ch];
      } else if (dragTarget === "Xp") {
        state.Xp = [cw, ch];
      } else if (dragTarget === "xp") {
        state.dxOverride = [cw - lastGeom.Px[0], ch - lastGeom.Px[1]];
      } else if (dragTarget === "o") {
        state.D = [clamp(cw, 0, 4.0), clamp(ch, -1.5, 1.5)];
        sD1.setValue(Number(state.D[0].toFixed(2)));
        sD2.setValue(Number(state.D[1].toFixed(2)));
      }
      update();
    });
    const stopDrag = () => {
      dragTarget = null;
      canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);

    const ro = new ResizeObserver(() => drawScene());
    ro.observe(grid);
    update();
  }

  // =========================================================================
  // Widget 5: 2D Deformation Gradient Laboratory (F, F^{-1}, q F Q^T)
  // =========================================================================
  function mountDeformGradientLab(container) {
    const PRESETS = {
      uniaxial: {
        label: "单轴拉伸 + 泊松收缩",
        F: [
          [1.4, 0.0],
          [0.0, 0.8],
        ],
        phi: 35,
        tq: 0,
        tQ: 0,
        note: "单轴拉伸伴随横向泊松收缩：F 为对角阵（j = 1.40 × 0.80 = 1.120），纵横轴方向仅伸长不偏转，其余斜向微线元既伸长又转向。",
      },
      simpleshear: {
        label: "简单剪切 · 等体积",
        F: [
          [1.0, 0.65],
          [0.0, 1.0],
        ],
        phi: 45,
        tq: 0,
        tQ: 0,
        note: "简单剪切中 j = det(F) = 1.000（面积严格守恒），但绝非无变形！拖动 φ 观察：水平方向线元 λ = 1，45° 方向明显拉长，135° 方向缩短。",
      },
      purerot: {
        label: "纯刚体转动",
        F: [
          [0.8, -0.6],
          [0.6, 0.8],
        ],
        phi: 35,
        tq: 0,
        tQ: 0,
        note: "纯刚体转动（约 36.9°）：F ∈ SO(2) 不等于 I，但任意角度线元伸长比恒为 λ = 1.000、单位圆映成单位圆——说明 F 混杂了伸长与转动，需下节变形张量 C 剥离转动。",
      },
      general: {
        label: "拉伸+剪切+转动",
        F: [
          [1.25, 0.45],
          [-0.2, 0.95],
        ],
        phi: 35,
        tq: 0,
        tQ: 0,
        note: "一般平面变形：单位方格变成面积为 |j| 的一般平行四边形，单位圆映成主伸长方向发生偏转的应变椭圆。",
      },
      coords: {
        label: "两点张量换基 qFQᵀ",
        F: [
          [1.3, 0.4],
          [-0.15, 0.85],
        ],
        phi: 35,
        tq: 30,
        tQ: -20,
        note: "同时旋转现时系（θ_q = 30°）与参考系（θ_Q = −20°）：分量矩阵按 F̄ = q F Qᵀ 变化，但微线元几何图景与不变量 det(F̄) = det(F) 严格不变。",
      },
    };

    const state = {
      preset: "uniaxial",
      F: [
        [...PRESETS.uniaxial.F[0]],
        [...PRESETS.uniaxial.F[1]],
      ],
      phi: PRESETS.uniaxial.phi,
      tq: PRESETS.uniaxial.tq,
      tQ: PRESETS.uniaxial.tQ,
    };

    function rot2(deg) {
      const r = deg * DEG;
      const c = Math.cos(r);
      const s = Math.sin(r);
      return [
        [c, s],
        [-s, c],
      ];
    }

    function mMul(A, B) {
      return [
        [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
        [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
      ];
    }

    function mTrans(A) {
      return [
        [A[0][0], A[1][0]],
        [A[0][1], A[1][1]],
      ];
    }

    function mVec(A, v) {
      return [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]];
    }

    function computeGrad() {
      const F = state.F;
      const j = F[0][0] * F[1][1] - F[0][1] * F[1][0];
      const invertible = Math.abs(j) > 1e-4;
      const Finv = invertible
        ? [
            [F[1][1] / j, -F[0][1] / j],
            [-F[1][0] / j, F[0][0] / j],
          ]
        : null;
      const J = Finv ? Finv[0][0] * Finv[1][1] - Finv[0][1] * Finv[1][0] : NaN;

      const q = rot2(state.tq);
      const Q = rot2(state.tQ);
      const Fbar = mMul(mMul(q, F), mTrans(Q));
      const detBar = Fbar[0][0] * Fbar[1][1] - Fbar[0][1] * Fbar[1][0];

      const phiRad = state.phi * DEG;
      const dX = [Math.cos(phiRad), Math.sin(phiRad)];
      const dx = mVec(F, dX);
      const lambda = Math.hypot(dx[0], dx[1]);
      let dPsi = (Math.atan2(dx[1], dx[0]) - phiRad) / DEG;
      if (dPsi > 180) dPsi -= 360;
      if (dPsi < -180) dPsi += 360;

      let invErr = 0;
      let matErr = 0;
      if (Finv) {
        const dXback = mVec(Finv, dx);
        invErr = Math.hypot(dXback[0] - dX[0], dXback[1] - dX[1]);
        const prod = mMul(F, Finv);
        matErr = Math.hypot(prod[0][0] - 1, prod[0][1], prod[1][0], prod[1][1] - 1);
      }

      return { F, j, J, Finv, invertible, Fbar, detBar, dX, dx, lambda, dPsi, invErr, matErr };
    }

    // Build DOM
    const root = document.createElement("div");
    root.className = "lab-root";

    const toolbar = document.createElement("div");
    toolbar.className = "lab-toolbar";
    const presetBtns = {};
    for (const [key, cfg] of Object.entries(PRESETS)) {
      const btn = makeButton(cfg.label, () => applyPreset(key));
      presetBtns[key] = btn;
      toolbar.append(btn);
    }
    const resetBtn = makeButton("重置", () => applyPreset(state.preset));
    resetBtn.classList.add("lab-btn-ghost");
    toolbar.append(resetBtn);

    const grid = document.createElement("div");
    grid.className = "lab-grid";

    // Left panel: dual reference/current deformation canvas
    const canvasWrap = document.createElement("div");
    canvasWrap.className = "lab-canvas-wrap";
    const canvasCap = document.createElement("div");
    canvasCap.className = "lab-canvas-cap";
    canvasCap.textContent = "参考构形 B（单位方格与单位圆）→ 现时构形 b（平行四边形与应变椭圆）";
    const canvas = document.createElement("canvas");
    canvas.className = "lab-canvas";
    canvas.style.cursor = "crosshair";
    const canvasHint = document.createElement("p");
    canvasHint.className = "lab-hint";
    canvasHint.textContent = "在左半区点击或拖动可旋转单位微线元 dX（蓝粗箭），右侧同步绘出映射后 dx = F dX（红粗箭）。";
    canvasWrap.append(canvasCap, canvas, canvasHint);

    // Right panel: sliders + 4 formula cards
    const ctrlCol = document.createElement("div");
    ctrlCol.className = "lab-ctrl-col";

    const sliderBox = document.createElement("div");
    sliderBox.className = "lab-sliders";
    const sliderTitle = document.createElement("div");
    sliderTitle.className = "lab-group-title";
    sliderTitle.textContent = "变形梯度分量 F_kK、微线元角 φ 与换基旋转";

    const sF11 = makeSlider("分量 F₁₁", -1.5, 2.0, 0.05, state.F[0][0], "", (v) => {
      state.F[0][0] = v;
      update();
    });
    const sF12 = makeSlider("分量 F₁₂", -1.5, 2.0, 0.05, state.F[0][1], "", (v) => {
      state.F[0][1] = v;
      update();
    });
    const sF21 = makeSlider("分量 F₂₁", -1.5, 2.0, 0.05, state.F[1][0], "", (v) => {
      state.F[1][0] = v;
      update();
    });
    const sF22 = makeSlider("分量 F₂₂", -1.5, 2.0, 0.05, state.F[1][1], "", (v) => {
      state.F[1][1] = v;
      update();
    });
    const sPhi = makeSlider("线元角 φ", 0, 360, 1, state.phi, "°", (v) => {
      state.phi = v;
      update();
    });
    const sTq = makeSlider("现时换基 θ_q", -90, 90, 1, state.tq, "°", (v) => {
      state.tq = v;
      update();
    });
    const sTQ = makeSlider("参考换基 θ_Q", -90, 90, 1, state.tQ, "°", (v) => {
      state.tQ = v;
      update();
    });
    sliderBox.append(sliderTitle, sF11.el, sF12.el, sF21.el, sF22.el, sPhi.el, sTq.el, sTQ.el);

    const eqGrid = document.createElement("div");
    eqGrid.className = "dg-eq-grid";

    function makeCard(cls, headText, badgeText) {
      const card = document.createElement("div");
      card.className = `dg-eq-card ${cls}`;
      const head = document.createElement("div");
      head.className = "dg-eq-head";
      const lbl = document.createElement("span");
      lbl.textContent = headText;
      head.append(lbl);
      if (badgeText) {
        const b = document.createElement("span");
        b.className = "dg-eq-badge";
        b.textContent = badgeText;
        head.append(b);
      }
      const val = document.createElement("div");
      val.className = "dg-eq-val";
      val.style.whiteSpace = "pre-line";
      card.append(head, val);
      eqGrid.append(card);
      return val;
    }

    const cardF = makeCard("dg-eq-card-blue", "物质变形梯度 F = Grad x", "");
    const cardFinv = makeCard("dg-eq-card-red", "空间变形梯度 F⁻¹", "作业");
    const cardFbar = makeCard("dg-eq-card-blue", "坐标变换 F̄ = q F Qᵀ", "推导");
    const cardDx = makeCard("dg-eq-card-green", "微线元映射 dx = F dX", "λ · Δψ");

    ctrlCol.append(sliderBox, eqGrid);
    grid.append(canvasWrap, ctrlCol);

    const eqStrip = document.createElement("div");
    eqStrip.className = "lab-eq-strip";
    const proofBar = document.createElement("div");
    proofBar.className = "lab-proof-bar";

    root.append(toolbar, grid, eqStrip, proofBar);
    container.replaceChildren(root);

    function drawArrow(ctx, x0, y0, x1, y1, color, width, dashed) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      if (len < 2) return;
      const headLen = Math.min(10, Math.max(5, len * 0.22));
      const ang = Math.atan2(dy, dx);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width || 2.1;
      ctx.lineCap = "round";
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1 - (dx / len) * headLen * 0.6, y1 - (dy / len) * headLen * 0.6);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - headLen * Math.cos(ang - 0.38), y1 - headLen * Math.sin(ang - 0.38));
      ctx.lineTo(x1 - headLen * Math.cos(ang + 0.38), y1 - headLen * Math.sin(ang + 0.38));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let leftCenter = null;

    function drawScene() {
      const { ctx, w, h } = setupHiDPICanvas(canvas, 340);
      const g = computeGrad();

      const scale = Math.min(w * 0.12, h * 0.23);
      const lx = w * 0.25;
      const ly = h * 0.54;
      const rx = w * 0.74;
      const ry = h * 0.54;
      leftCenter = { x: lx, y: ly, midX: w * 0.5 };

      const toL = (x, y) => [lx + x * scale, ly - y * scale];
      const toR = (x, y) => [rx + x * scale, ry - y * scale];

      // Titles for left & right panels
      ctx.save();
      ctx.fillStyle = "#1e3a8a";
      ctx.font = '700 12px "Microsoft YaHei UI", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("参考构形 B（初始微元）", lx, 18);
      ctx.fillStyle = "#991b1b";
      ctx.fillText("现时构形 b（F 映射后）", rx, 18);
      ctx.restore();

      // Middle mapping arrow B -> b
      drawArrow(ctx, w * 0.45, h * 0.52, w * 0.53, h * 0.52, "#15803d", 2.2, false);
      drawLabelPill(ctx, w * 0.49, h * 0.52 - 16, "F", "#15803d", "rgba(240,253,244,0.95)");

      // --- Left: Reference B ---
      ctx.save();
      ctx.strokeStyle = "#e2e8df";
      ctx.lineWidth = 1;
      for (const axis of [
        [toL(-1.35, 0), toL(1.35, 0)],
        [toL(0, -1.35), toL(0, 1.35)],
      ]) {
        ctx.beginPath();
        ctx.moveTo(axis[0][0], axis[0][1]);
        ctx.lineTo(axis[1][0], axis[1][1]);
        ctx.stroke();
      }
      ctx.restore();

      // Reference unit square [0,1]^2
      ctx.save();
      const p00 = toL(0, 0), p10 = toL(1, 0), p11 = toL(1, 1), p01 = toL(0, 1);
      ctx.fillStyle = "rgba(37, 99, 235, 0.10)";
      ctx.strokeStyle = "rgba(37, 99, 235, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p00[0], p00[1]);
      ctx.lineTo(p10[0], p10[1]);
      ctx.lineTo(p11[0], p11[1]);
      ctx.lineTo(p01[0], p01[1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Unit circle |dX| = 1
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "rgba(30, 58, 138, 0.55)";
      ctx.beginPath();
      ctx.arc(lx, ly, scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Optional rotated reference axes Q
      if (state.tQ !== 0) {
        const thQ = state.tQ * DEG;
        drawArrow(ctx, lx, ly, ...toL(1.25 * Math.cos(thQ), 1.25 * Math.sin(thQ)), "#6b7280", 1.3, true);
        drawArrow(ctx, lx, ly, ...toL(-1.25 * Math.sin(thQ), 1.25 * Math.cos(thQ)), "#6b7280", 1.3, true);
      }

      // Basis I_1, I_2 and probe dX
      drawArrow(ctx, lx, ly, ...p10, "#1e40af", 1.8, false);
      drawArrow(ctx, lx, ly, ...p01, "#1e40af", 1.8, false);
      const dXEnd = toL(g.dX[0], g.dX[1]);
      drawArrow(ctx, lx, ly, dXEnd[0], dXEnd[1], "#1d4ed8", 3.0, false);
      drawLabelPill(ctx, dXEnd[0], dXEnd[1] - 13, "dX", "#1d4ed8", "rgba(239,246,255,0.95)");

      // --- Right: Current b ---
      ctx.save();
      ctx.strokeStyle = "#e2e8df";
      ctx.lineWidth = 1;
      for (const axis of [
        [toR(-1.6, 0), toR(1.6, 0)],
        [toR(0, -1.6), toR(0, 1.6)],
      ]) {
        ctx.beginPath();
        ctx.moveTo(axis[0][0], axis[0][1]);
        ctx.lineTo(axis[1][0], axis[1][1]);
        ctx.stroke();
      }
      ctx.restore();

      // Deformed parallelogram of [0,1]^2
      const f1 = [g.F[0][0], g.F[1][0]];
      const f2 = [g.F[0][1], g.F[1][1]];
      const q00 = toR(0, 0);
      const q10 = toR(f1[0], f1[1]);
      const q11 = toR(f1[0] + f2[0], f1[1] + f2[1]);
      const q01 = toR(f2[0], f2[1]);
      ctx.save();
      ctx.fillStyle = g.j > 0 ? "rgba(220, 38, 38, 0.11)" : "rgba(180, 83, 9, 0.18)";
      ctx.strokeStyle = g.j > 0 ? "rgba(220, 38, 38, 0.65)" : "#b45309";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(q00[0], q00[1]);
      ctx.lineTo(q10[0], q10[1]);
      ctx.lineTo(q11[0], q11[1]);
      ctx.lineTo(q01[0], q01[1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Strain ellipse (image of unit circle under F)
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = "rgba(185, 28, 28, 0.65)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const p = mVec(g.F, [Math.cos(a), Math.sin(a)]);
        const [px, py] = toR(p[0], p[1]);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Optional rotated current axes q
      if (state.tq !== 0) {
        const thq = state.tq * DEG;
        drawArrow(ctx, rx, ry, ...toR(1.35 * Math.cos(thq), 1.35 * Math.sin(thq)), "#6b7280", 1.3, true);
        drawArrow(ctx, rx, ry, ...toR(-1.35 * Math.sin(thq), 1.35 * Math.cos(thq)), "#6b7280", 1.3, true);
      }

      // Mapped basis & mapped probe dx
      drawArrow(ctx, rx, ry, ...q10, "#991b1b", 1.8, false);
      drawArrow(ctx, rx, ry, ...q01, "#991b1b", 1.8, false);
      const dxEnd = toR(g.dx[0], g.dx[1]);
      drawArrow(ctx, rx, ry, dxEnd[0], dxEnd[1], "#dc2626", 3.0, false);
      drawLabelPill(ctx, dxEnd[0], dxEnd[1] - 13, "dx", "#b91c1c", "rgba(254,242,242,0.95)");
    }

    function fmtMat(M) {
      return `[ ${fmtPlain(M[0][0])},  ${fmtPlain(M[0][1])} ;\n  ${fmtPlain(M[1][0])},  ${fmtPlain(M[1][1])} ]`;
    }

    function update() {
      for (const [k, btn] of Object.entries(presetBtns)) {
        btn.classList.toggle("is-active", state.preset === k);
      }
      const g = computeGrad();

      cardF.textContent = `${fmtMat(g.F)}\nj = det(F) = ${fmtPlain(g.j)}${g.j <= 0 ? "  ⚠ 非物理(j≤0)" : ""}`;
      cardFinv.textContent = g.invertible
        ? `${fmtMat(g.Finv)}\nJ = det(F⁻¹) = ${fmtPlain(g.J)}`
        : "奇异矩阵（j ≈ 0，不可求逆）";
      cardFbar.textContent = `${fmtMat(g.Fbar)}\ndet(F̄) = ${fmtPlain(g.detBar)}`;
      cardDx.textContent =
        `dX = (${fmtPlain(g.dX[0])}, ${fmtPlain(g.dX[1])})\n` +
        `dx = (${fmtPlain(g.dx[0])}, ${fmtPlain(g.dx[1])})\n` +
        `λ = ${g.lambda.toFixed(3)}，Δψ = ${fmtSigned(g.dPsi)}°`;

      eqStrip.replaceChildren();
      const l1 = document.createElement("div");
      l1.textContent = g.invertible
        ? `互逆校验：j·J = ${(g.j * g.J).toFixed(4)}   |   ‖F·F⁻¹ − I‖ = ${g.matErr.toExponential(1)}   |   ‖dX − F⁻¹dx‖ = ${g.invErr.toExponential(1)}`
        : "奇异警示：det(F) ≈ 0 时微面元/体积被压扁为零，空间变形梯度 F⁻¹ 不存在（违反连续介质不可入性）。";
      const l2 = document.createElement("div");
      l2.className = "lab-eq-highlight";
      l2.textContent =
        `换基不变量对账：det(F̄) = ${fmtPlain(g.detBar)} = det(F) = ${fmtPlain(g.j)}   （θ_q = ${state.tq}°,  θ_Q = ${state.tQ}°）`;
      eqStrip.append(l1, l2);

      proofBar.textContent = PRESETS[state.preset].note;
      drawScene();
    }

    function applyPreset(key) {
      const cfg = PRESETS[key];
      state.preset = key;
      state.F = [
        [...cfg.F[0]],
        [...cfg.F[1]],
      ];
      state.phi = cfg.phi;
      state.tq = cfg.tq;
      state.tQ = cfg.tQ;
      sF11.setValue(state.F[0][0]);
      sF12.setValue(state.F[0][1]);
      sF21.setValue(state.F[1][0]);
      sF22.setValue(state.F[1][1]);
      sPhi.setValue(state.phi);
      sTq.setValue(state.tq);
      sTQ.setValue(state.tQ);
      update();
    }

    let draggingPhi = false;
    function updatePhiFromPointer(e) {
      if (!leftCenter) return;
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      if (px > leftCenter.midX + 10) return;
      const dx = px - leftCenter.x;
      const dy = -(py - leftCenter.y);
      if (Math.hypot(dx, dy) < 6) return;
      let deg = Math.round(Math.atan2(dy, dx) / DEG);
      if (deg < 0) deg += 360;
      state.phi = deg;
      sPhi.setValue(deg);
      update();
    }

    canvas.addEventListener("pointerdown", (e) => {
      draggingPhi = true;
      canvas.setPointerCapture(e.pointerId);
      updatePhiFromPointer(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (draggingPhi) updatePhiFromPointer(e);
    });
    const endDrag = () => {
      draggingPhi = false;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    const ro = new ResizeObserver(() => drawScene());
    ro.observe(grid);
    update();
  }

  window.classroomWidgets = {
    "shifter-3d": mountShifterLab,
    "vector-decomp-3d": mountVectorDecompLab,
    "material-derivative-lab": mountMaterialDerivativeLab,
    "deformation-geom-lab": mountDeformationGeomLab,
    "deform-gradient-lab": mountDeformGradientLab,
  };
})();
