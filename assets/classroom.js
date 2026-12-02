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
  byId("lesson-title").textContent = lesson ? [lesson.code, lesson.title].filter(Boolean).join(" ") : "课程即将上线";
  byId("description").textContent = lesson?.description ?? "课程发布后会显示在目录中。";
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
