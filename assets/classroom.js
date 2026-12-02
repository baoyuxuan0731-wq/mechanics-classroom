const course = window.course;
const lessons = course.chapters.flatMap((chapter) => chapter.lessons);
const byId = (id) => document.getElementById(id);
const list = byId("lessons");
const query = byId("query");
const player = byId("player");
const poster = byId("poster");
const screen = byId("screen");
const caption = byId("caption");
const playerStatus = byId("player-status");
const notes = byId("lesson-notes");
let current;

function lessonFromUrl() {
  const id = new URL(window.location.href).searchParams.get("lesson");
  return lessons.find((lesson) => lesson.id === id) ?? lessons[0];
}

function renderMath(el, tex, displayMode) {
  if (window.katex) {
    window.katex.render(tex, el, { displayMode, throwOnError: false, strict: false });
  } else {
    el.textContent = tex;
  }
}

const TEXT_STYLE_MAP = {
  r: ["span", "txt-red"],
  rb: ["strong", "txt-red"],
  b: ["span", "txt-blue"],
  bb: ["strong", "txt-blue"],
  o: ["span", "txt-orange"],
  box: ["span", "txt-box"],
};

function appendRichText(container, text) {
  const parts = String(text).split(/(\$[^$]+\$|\*\*[^*]+\*\*|\{(?:rb|bb|box|r|b|o):[^}]+\})/g);
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      const span = document.createElement("span");
      span.className = "math-inline";
      renderMath(span, part.slice(1, -1), false);
      container.append(span);
    } else if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const strong = document.createElement("strong");
      appendRichText(strong, part.slice(2, -2));
      container.append(strong);
    } else {
      const styled = part.match(/^\{(rb|bb|box|r|b|o):([^}]+)\}$/);
      if (styled) {
        const [tag, cls] = TEXT_STYLE_MAP[styled[1]];
        const el = document.createElement(tag);
        el.className = cls;
        appendRichText(el, styled[2]);
        container.append(el);
      } else {
        container.append(document.createTextNode(part));
      }
    }
  }
}

function renderRichText(container, text) {
  container.replaceChildren();
  if (!text) return;
  appendRichText(container, text);
}

function renderFigure(figure) {
  const frame = document.createElement("figure");
  const image = document.createElement("img");
  const label = document.createElement("figcaption");
  frame.className = "lesson-figure";
  image.src = figure.src;
  image.alt = figure.alt;
  if (figure.width) image.width = figure.width;
  if (figure.height) image.height = figure.height;
  image.loading = "lazy";
  renderRichText(label, figure.caption);
  frame.append(image, label);
  return frame;
}

function renderFormulaBlock(block) {
  const row = document.createElement("div");
  row.className = "formula-row";

  if (block.label) {
    const label = document.createElement("span");
    label.className = "formula-label";
    label.textContent = block.label;
    row.append(label);
  }

  const main = document.createElement("div");
  main.className = "formula-main";

  const box = document.createElement("div");
  box.className = "formula-box";
  if (block.box === "red" || block.box === "blue") {
    box.classList.add(`formula-box-${block.box}`);
  }

  const math = document.createElement("div");
  math.className = "formula-math";
  renderMath(math, block.tex, true);
  box.append(math);
  main.append(box);

  if (block.badge) {
    const badge = document.createElement("span");
    badge.className = "formula-badge";
    badge.textContent = block.badge;
    main.append(badge);
  }

  row.append(main);

  if (block.num) {
    const num = document.createElement("span");
    num.className = "formula-num";
    num.textContent = block.num;
    row.append(num);
  }

  return row;
}

function renderBlock(block) {
  if (!block) return document.createDocumentFragment();

  switch (block.type) {
    case "p": {
      const p = document.createElement("p");
      if (block.tone === "note") p.className = "note-callout";
      renderRichText(p, block.text);
      return p;
    }
    case "list": {
      const el = document.createElement(block.ordered ? "ol" : "ul");
      el.className = "note-list";
      for (const item of block.items || []) {
        const li = document.createElement("li");
        renderRichText(li, item);
        el.append(li);
      }
      return el;
    }
    case "subhead": {
      const h4 = document.createElement("h4");
      h4.className = "note-subhead";
      renderRichText(h4, block.text);
      return h4;
    }
    case "legend": {
      const wrap = document.createElement("div");
      wrap.className = "note-legend";
      for (const item of block.items || []) {
        const chip = document.createElement("span");
        chip.className = "legend-chip";
        if (item.color) chip.classList.add(`legend-${item.color}`);
        const swatch = document.createElement("i");
        swatch.setAttribute("aria-hidden", "true");
        const text = document.createElement("span");
        renderRichText(text, item.text);
        chip.append(swatch, text);
        wrap.append(chip);
      }
      return wrap;
    }
    case "formula":
      return renderFormulaBlock(block);
    case "derivation": {
      const details = document.createElement("details");
      details.className = "derivation-block";
      if (block.tone === "alt") details.classList.add("derivation-alt");
      details.open = block.open !== false;
      const summary = document.createElement("summary");
      renderRichText(summary, block.title || "推导过程");
      const body = document.createElement("div");
      body.className = "derivation-body";
      for (const step of block.steps || []) {
        body.append(renderBlock(step));
      }
      details.append(summary, body);
      return details;
    }
    case "figure":
      return renderFigure(block);
    case "table": {
      const wrap = document.createElement("div");
      wrap.className = "table-wrap";
      const table = document.createElement("table");
      table.className = "lesson-table";
      if (block.caption) {
        const cap = document.createElement("caption");
        renderRichText(cap, block.caption);
        table.append(cap);
      }
      if (block.headers?.length) {
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");
        for (const h of block.headers) {
          const th = document.createElement("th");
          th.scope = "col";
          renderRichText(th, h);
          tr.append(th);
        }
        thead.append(tr);
        table.append(thead);
      }
      if (block.rows?.length) {
        const tbody = document.createElement("tbody");
        for (const row of block.rows) {
          const tr = document.createElement("tr");
          for (const cell of row) {
            const td = document.createElement("td");
            renderRichText(td, cell);
            tr.append(td);
          }
          tbody.append(tr);
        }
        table.append(tbody);
      }
      wrap.append(table);
      return wrap;
    }
    case "cards": {
      const cards = document.createElement("div");
      cards.className = "dim-cards";
      for (const item of block.items || []) {
        const card = document.createElement("div");
        card.className = "dim-card";
        const title = document.createElement("div");
        title.className = "dim-card-title";
        renderRichText(title, item.title);
        const formula = document.createElement("div");
        formula.className = "dim-card-formula";
        if (item.accent) formula.classList.add(`accent-${item.accent}`);
        formula.textContent = item.formula;
        const desc = document.createElement("div");
        desc.className = "dim-card-desc";
        renderRichText(desc, item.desc);
        card.append(title, formula, desc);
        cards.append(card);
      }
      return cards;
    }
    case "widget": {
      const card = document.createElement("div");
      card.className = "widget-card";
      card.dataset.widget = block.name || "";
      if (block.title || block.subtitle) {
        const head = document.createElement("div");
        head.className = "widget-head";
        if (block.title) {
          const title = document.createElement("h4");
          title.className = "widget-title";
          renderRichText(title, block.title);
          head.append(title);
        }
        if (block.subtitle) {
          const sub = document.createElement("p");
          sub.className = "widget-subtitle";
          renderRichText(sub, block.subtitle);
          head.append(sub);
        }
        card.append(head);
      }
      const mount = document.createElement("div");
      mount.className = "widget-mount";
      card.append(mount);
      if (typeof window.classroomWidgets?.[block.name] === "function") {
        window.classroomWidgets[block.name](mount, block);
      }
      if (block.staticFigures?.length) {
        const ref = document.createElement("details");
        ref.className = "widget-static-ref";
        const sum = document.createElement("summary");
        sum.textContent = `查看原讲义静态配图对照（${block.staticFigures.length} 张）`;
        const body = document.createElement("div");
        body.className = "widget-static-body";
        for (const fig of block.staticFigures) {
          body.append(renderFigure(fig));
        }
        ref.append(sum, body);
        card.append(ref);
      }
      return card;
    }
    default:
      return document.createDocumentFragment();
  }
}

function renderCatalog() {
  const keywords = query.value.toLowerCase().trim().split(/\s+/);
  const courseTitle = document.createElement("h3");
  courseTitle.textContent = course.title;
  let count = 0;
  list.replaceChildren();
  list.append(courseTitle);
  for (const chapter of course.chapters) {
    const visibleLessons = chapter.lessons.filter((lesson) => {
      const text = [course.title, chapter.title, lesson.code, lesson.title, lesson.description].join(" ").toLowerCase();
      return keywords.every((keyword) => text.includes(keyword));
    });
    if (!visibleLessons.length) continue;
    const chapterTitle = document.createElement("h4");
    const chapterList = document.createElement("ul");
    chapterTitle.textContent = chapter.title;
    chapterList.className = "lesson-list";
    chapterList.setAttribute("aria-label", chapter.title);
    for (const lesson of visibleLessons) chapterList.append(catalogEntry(lesson));
    list.append(chapterTitle, chapterList);
    count += visibleLessons.length;
  }
  list.hidden = count === 0;
  byId("count").textContent = `${count} 节`;
  const empty = byId("empty");
  empty.textContent = lessons.length ? "没有找到匹配的课节。" : "课节发布后会显示在这里。";
  empty.hidden = count > 0;
}

function catalogEntry(lesson) {
  const item = document.createElement("li");
  if (lesson.level === 2 || /^S\d+-\d+-\d+/i.test(lesson.code || "")) {
    item.className = "is-sub";
  }
  const button = document.createElement("button");
  const title = document.createElement("span");
  button.type = "button";
  button.dataset.lesson = lesson.id;
  if (lesson === current) button.setAttribute("aria-current", "true");
  if (lesson.code) {
    const code = document.createElement("span");
    code.className = "lesson-code";
    code.textContent = lesson.code;
    button.append(code, " ");
  }
  title.textContent = lesson.title;
  button.append(title);
  item.append(button);
  return item;
}

function renderNotes(lesson) {
  notes.replaceChildren();
  notes.hidden = !lesson?.notes?.length;
  if (notes.hidden) return;

  for (const { heading, paragraphs = [], blocks = [], figure } of lesson.notes) {
    const section = document.createElement("section");
    const title = document.createElement("h3");
    renderRichText(title, heading);
    section.append(title);
    for (const paragraph of paragraphs) {
      const text = document.createElement("p");
      renderRichText(text, paragraph);
      section.append(text);
    }
    for (const block of blocks) {
      section.append(renderBlock(block));
    }
    if (figure) {
      section.append(renderFigure(figure));
    }
    notes.append(section);
  }

  if (lesson.question && lesson.answer) {
    const check = document.createElement("section");
    const title = document.createElement("h3");
    const question = document.createElement("p");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const answer = document.createElement("p");
    check.className = "lesson-check";
    title.textContent = "课堂自测";
    renderRichText(question, lesson.question);
    summary.textContent = "查看答案";
    renderRichText(answer, lesson.answer);
    details.append(summary, answer);
    check.append(title, question, details);
    notes.append(check);
  }

  if (lesson.source) {
    const source = document.createElement("p");
    source.className = "lesson-source";
    renderRichText(source, lesson.source);
    notes.append(source);
  }
}

function showLesson(lesson) {
  if (lesson === current && lesson) return;
  current = lesson;
  byId("lesson-title").textContent = lesson ? [lesson.code, lesson.title].filter(Boolean).join(" ") : "课程即将上线";
  renderRichText(byId("description"), lesson?.description ?? "课程发布后会显示在目录中。");
  byId("topic").textContent = course.chapters.find((chapter) => chapter.lessons.includes(lesson))?.title ?? "";
  byId("availability").textContent = lesson?.video ? (lesson.duration ?? "") : (lesson && !lesson.notes?.length ? "视频待上传" : "");
  playerStatus.hidden = true;
  renderNotes(lesson);

  player.pause();
  player.removeAttribute("src");
  player.removeAttribute("poster");
  poster.removeAttribute("src");
  if (lesson?.poster) {
    if (lesson.video) player.poster = lesson.poster;
    else {
      poster.src = lesson.poster;
      poster.alt = `${lesson.title}的课程画面`;
    }
  }
  player.hidden = !lesson?.video;
  poster.hidden = !lesson?.poster || Boolean(lesson.video);
  caption.hidden = poster.hidden;
  screen.hidden = player.hidden && poster.hidden;
  if (lesson?.video) player.src = lesson.video;
  player.load();
  renderCatalog();
}

list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-lesson]");
  if (!button) return;
  if (button.dataset.lesson !== current?.id) {
    const url = new URL(window.location.href);
    url.searchParams.set("lesson", button.dataset.lesson);
    url.hash = "";
    window.history.pushState(null, "", url);
    showLesson(lessonFromUrl());
  }
  const heading = byId("lesson-title");
  heading.focus({ preventScroll: true });
  heading.closest(".lesson").scrollIntoView({ block: "start" });
});
query.addEventListener("input", renderCatalog);
window.addEventListener("popstate", () => showLesson(lessonFromUrl()));
player.addEventListener("error", () => {
  if (!current?.video) return;
  playerStatus.textContent = "视频加载失败。请检查视频链接或刷新后重试。";
  playerStatus.hidden = false;
});
player.addEventListener("loadeddata", () => {
  playerStatus.hidden = true;
});

showLesson(lessonFromUrl());
