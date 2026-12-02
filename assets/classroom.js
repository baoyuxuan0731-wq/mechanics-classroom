const lessons = window.lessons;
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

function renderCatalog() {
  const keywords = query.value.toLowerCase().trim().split(/\s+/);
  const visibleLessons = lessons.filter((lesson) => {
    const text = [lesson.title, lesson.topic, lesson.description].join(" ").toLowerCase();
    return keywords.every((keyword) => text.includes(keyword));
  });

  list.replaceChildren();
  byId("count").textContent = `${visibleLessons.length} 节`;
  byId("empty").hidden = visibleLessons.length > 0 || lessons.length === 0;
  for (const lesson of visibleLessons) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const icon = document.createElement("span");
    const entry = document.createElement("span");
    const title = document.createElement("strong");
    const detail = document.createElement("small");
    button.type = "button";
    button.dataset.lesson = lesson.id;
    if (lesson === current) button.setAttribute("aria-current", "true");
    icon.className = "lesson-icon";
    icon.setAttribute("aria-hidden", "true");
    if (!lesson.video) icon.dataset.pending = "";
    entry.className = "entry";
    title.textContent = lesson.title;
    const status = lesson.video ? lesson.duration : (lesson.notes?.length ? "讲义" : "待上传");
    detail.textContent = [lesson.topic, status].filter(Boolean).join(" · ");
    entry.append(title, detail);
    button.append(icon, entry);
    item.append(button);
    list.append(item);
  }
}

function renderNotes(lesson) {
  notes.replaceChildren();
  notes.hidden = !lesson?.notes?.length;
  if (notes.hidden) return;

  for (const { heading, paragraphs, figure } of lesson.notes) {
    const section = document.createElement("section");
    const title = document.createElement("h3");
    title.textContent = heading;
    section.append(title);
    for (const paragraph of paragraphs) {
      const text = document.createElement("p");
      text.textContent = paragraph;
      section.append(text);
    }
    if (figure) {
      const frame = document.createElement("figure");
      const image = document.createElement("img");
      const label = document.createElement("figcaption");
      frame.className = "lesson-figure";
      image.src = figure.src;
      image.alt = figure.alt;
      image.width = figure.width;
      image.height = figure.height;
      image.loading = "lazy";
      label.textContent = figure.caption;
      frame.append(image, label);
      section.append(frame);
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
    question.textContent = lesson.question;
    summary.textContent = "查看答案";
    answer.textContent = lesson.answer;
    details.append(summary, answer);
    check.append(title, question, details);
    notes.append(check);
  }

  if (lesson.source) {
    const source = document.createElement("p");
    source.className = "lesson-source";
    source.textContent = lesson.source;
    notes.append(source);
  }
}

function showLesson(lesson) {
  if (lesson === current && lesson) return;
  current = lesson;
  byId("lesson-title").textContent = lesson?.title ?? "课程即将上线";
  byId("description").textContent = lesson?.description ?? "课程发布后会显示在目录中。";
  byId("topic").textContent = lesson?.topic ?? "";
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
  if (!button || button.dataset.lesson === current?.id) return;
  const url = new URL(window.location.href);
  url.searchParams.set("lesson", button.dataset.lesson);
  window.history.pushState(null, "", url);
  showLesson(lessonFromUrl());
  list.querySelector('[aria-current="true"]')?.focus({ preventScroll: true });
  if (window.matchMedia("(max-width: 900px)").matches) {
    byId("screen").parentElement.scrollIntoView({ block: "start" });
  }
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
