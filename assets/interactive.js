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

  window.classroomWidgets = {
    "shifter-3d": mountShifterLab,
    "vector-decomp-3d": mountVectorDecompLab,
  };
})();
