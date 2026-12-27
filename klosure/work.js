/* Klosure / 01. Only the focused frame opens the player.
   Its moving cover layers are decorative; they never capture pointer events. */
(() => {
  const section = document.getElementById("work");
  if (!section) return;
  let english = document.documentElement.lang.startsWith("en");
  const t = (cn, en) => (english ? en : cn);
  const indexLabel = (n) => String(n + 1).padStart(2, "0");
  const films = [
    {
      id: "BV1dS4y1t7ye",
      poster: "cbc2e312034fb605283274ed912cc8c54a23e715",
      duration: "06:50",
      views: 861,
      date: "2022.08.01",
      term: "NEIJUAN",
      label: ["内卷", "The rat race"],
      title: [
        "如何向年薪8万美刀的美国青年解释“内卷”？",
        "How do you explain “neijuan” to an American making $80,000 a year?",
      ],
      note: [
        "“竞争”很好翻译，难的是说清楚那种原地踏步的感觉。大家都付出更多，却没人敢先停下来。",
        "Competition is easy to translate. What gets lost is the feeling of running in place, working harder because nobody can afford to stop first.",
      ],
    },
    {
      id: "BV1LG4y1z7UW",
      poster: "6087406e3adb2c50b5c40d1ca08d48f359bfae9b",
      duration: "08:26",
      views: 551,
      date: "2022.09.11",
      term: "TANGPING",
      label: ["躺平", "Opting out"],
      title: [
        "如何向年薪10万美刀的美国电焊工解释“躺平”？",
        "Explaining “lying flat” to an American welder making $100,000 a year",
      ],
      note: [
        "把“躺平”直译成 lying flat，听起来就像午睡。我想聊的是，收入再高，一个人能不能选择少工作一点？",
        "“Lying flat” sounds like a nap in English. Talking to a welder brings it back to a question about time: can a good income buy you the freedom to work less?",
      ],
    },
    {
      id: "BV1ABQZBPE9n",
      poster: "56198507c43e359eaa663aa1d898d8528e05a87e",
      duration: "06:27",
      views: 429,
      date: "2026.03.23",
      term: "DOUYIN",
      label: ["中国抖音", "Discovering Douyin"],
      title: [
        "美国老哥对中国的误解有多离谱？直到他下载了中国抖音…",
        "What changed when an American downloaded Douyin?",
      ],
      note: [
        "从队友问起中国版 TikTok 的名字聊开去。02:53，我把回答里重复的 Douyin 留在双语字幕里，让读字幕的人也听见对话的节奏。",
        "A teammate asks for the name of China’s TikTok. At 02:53 both subtitle tracks repeat “Douyin,” keeping the rhythm of the spoken answer.",
      ],
      local: "media/douyin.mp4",
    },
  ];
  const copy = (pair) => pair[english ? 1 : 0];
  const external =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 20 20 4M5 4h15v15"/></svg>';
  const play =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 2 22 12 5 22Z"/></svg>';
  const previous =
    '<svg viewBox="0 0 26 18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M25 9H2m8-8L2 9l8 8"/></svg>';
  const source = (f) => "https://www.bilibili.com/video/" + f.id + "/";
  const emit = (value) =>
    window.dispatchEvent(new CustomEvent("kl-video", { detail: value }));
  const get = (selector) => section.querySelector(selector);
  let selected = 0;
  let showing = null;
  let useLocal = false;
  const dialog = document.createElement("dialog");
  dialog.id = "kl-reel";
  dialog.setAttribute("data-lenis-prevent", "");
  dialog.setAttribute("aria-labelledby", "kl-reel-title");
  dialog.innerHTML =
    '<div class="kf-reel-inner"><div class="kf-reel-top"><span class="kf-source"></span><button type="button" class="kf-close" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 16 16M4 20 20 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button></div>' +
    '<div class="kf-screen"></div><div class="kf-reel-foot"><div id="kl-reel-title"></div><a class="kf-original" target="_blank" rel="noopener"></a></div></div>';
  document.body.append(dialog);
  const screen = dialog.querySelector(".kf-screen");
  const close = dialog.querySelector(".kf-close");
  const original = dialog.querySelector(".kf-original");
  function translatePlayer() {
    if (!showing) return;
    dialog.querySelector("#kl-reel-title").textContent = copy(showing.title);
    const embedded = screen.querySelector("iframe");
    if (embedded) embedded.title = copy(showing.title);
    dialog.querySelector(".kf-source").textContent =
      (useLocal
        ? t("本地原片", "LOCAL FILM")
        : t("哔哩哔哩 · 在线播放", "BILIBILI · ONLINE")) +
      "   /   " +
      showing.duration;
    close.setAttribute("aria-label", t("关闭影片", "Close video"));
    original.innerHTML =
      t("在 B 站看原片", "Watch on Bilibili") + " " + external;
    original.href = source(showing);
  }
  function playFilm(index = 0, seconds = 0) {
    const film = films[index] || films[0];
    const start = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
    showing = film;
    if (!dialog.open) {
      dialog.showModal();
      emit(true);
    }
    function stream() {
      useLocal = false;
      const frame = document.createElement("iframe");
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.title = copy(film.title);
      frame.src =
        "https://player.bilibili.com/player.html?bvid=" +
        film.id +
        "&page=1&autoplay=1&danmaku=0&t=" +
        Math.floor(start);
      screen.replaceChildren(frame);
      translatePlayer();
    }
    if (film.local) {
      useLocal = true;
      const video = document.createElement("video");
      video.playsInline = true;
      video.controls = true;
      video.autoplay = true;
      video.addEventListener(
        "error",
        () => {
          if (dialog.open && video.isConnected) stream();
        },
        { once: true },
      );
      if (start > 0)
        video.addEventListener(
          "loadedmetadata",
          () => {
            video.currentTime = Math.min(
              start,
              Math.max(0, video.duration - 0.25),
            );
          },
          { once: true },
        );
      screen.replaceChildren(video);
      video.src = film.local;
      translatePlayer();
      video.play().catch(() => {}); // Native controls remain available when autoplay is denied.
    } else stream();
  }
  window.playFilm = playFilm;
  close.onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.onclose = () => {
    if (dialog.open) return;
    screen.querySelector("video")?.pause();
    screen.replaceChildren();
    showing = null;
    emit(false);
  };

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const modulo = (v, n = 3) => ((v % n) + n) % n;
  const reel = Array.from({ length: 9 }, (_, i) => films[i % 3]);
  section.setAttribute("aria-labelledby", "kf-heading");
  section.innerHTML = `
   <div class="kf-head">
    <span class="kf-kicker"></span>
    <h2 id="kf-heading">Selected <em>films</em></h2>
    <a class="kf-account" target="_blank" rel="noopener" href="https://space.bilibili.com/41269606">Bilibili ${external}</a>
   </div>
   <div class="kf-booth">
    <div class="kf-reel">${reel
      .map(
        (
          f,
          j,
        ) => `<button class="kf-frame" type="button" tabindex="-1" aria-hidden="true">
      <span class="kf-edge"><span>KLOSURE　 •　 0${(j % 3) + 1}</span><span>▶　${f.date}</span></span>
      <span class="kf-picture"><span class="kf-type">${f.term}</span><span class="kf-play">${play}</span></span>
      <span class="kf-edge kf-low"><span>${f.term}　/　${f.duration}</span><span>◀　0${(j % 3) + 1}A</span></span>
     </button>`,
      )
      .join("")}
    </div>
   </div>
   <div class="kf-deck">
    <button class="kf-prev" type="button">${previous}</button>
    <div class="kf-contents" aria-live="polite" aria-atomic="true"></div>
    <button class="kf-next" type="button">${previous}</button>
   </div>
   <div class="kf-rail">
    <span class="kf-hint"></span>
    <div class="kf-choices">${films.map((f, i) => `<button class="kf-tab"><span>0${i + 1}</span><b></b></button>`).join("")}<i></i></div>
    <span class="kf-date"></span>
   </div>`;
  const frames = Array.from(section.querySelectorAll(".kf-frame")),
    tabs = Array.from(section.querySelectorAll(".kf-tab")),
    booth = get(".kf-booth"),
    track = get(".kf-reel");
  const prev = get(".kf-prev"),
    next = get(".kf-next");
  // The reel runs on an unbounded axis; off-screen duplicates wrap around.
  let pos = 0,
    destination = 0,
    frameId = 0,
    last = 0,
    drag = null,
    blockClick = false;
  function paint() {
    const mobile = innerWidth < 760;
    frames.forEach((el, j) => {
      const d = modulo(j - pos + 4.5, 9) - 4.5;
      const a = Math.abs(d);
      const visible = a < 2.65;
      if (el.hidden === visible) el.hidden = !visible;
      if (!visible) return;
      const z = Math.min(1, a),
        tilt = Math.sign(d) * Math.sin((z * Math.PI) / 2);
      el.style.transform =
        "translate3d(" +
        (-50 + d * (mobile ? 98 : 96)) +
        "%," +
        (-50 + z * z * 5) +
        "%,0) perspective(1300px) rotateY(" +
        -tilt * 18 +
        "deg) rotateZ(" +
        tilt * 4.8 +
        "deg) scale(" +
        (1 - z * 0.104) +
        ")";
      el.style.zIndex = Math.round(100 - a * 32);
      el.style.setProperty("--dim", (z * 0.58).toFixed(3));
    });
  }
  function roll(now) {
    const dt = Math.max(1, Math.min(now - last, 40));
    last = now;
    pos += (destination - pos) * (1 - Math.exp(-dt / 112));
    if (reduced.matches || Math.abs(pos - destination) < 0.00065)
      pos = destination;
    paint();
    frameId = pos === destination ? 0 : requestAnimationFrame(roll);
  }
  function settle() {
    if (frameId) cancelAnimationFrame(frameId);
    last = performance.now();
    frameId = requestAnimationFrame(roll);
  }
  function caption() {
    const f = films[selected];
    get(".kf-contents").innerHTML = `<div class="kf-sheet">
       <div class="kf-count">${english ? f.views + "K views" : (f.views / 10).toFixed(1) + " 万播放"} <i></i> ${f.duration}</div>
       <button type="button" class="kf-article-title">${copy(f.title)}</button>
       <p>${copy(f.note)}</p>
      </div>`;
    get(".kf-article-title").onclick = () => playFilm(selected);
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-pressed", i === selected);
      tab.querySelector("b").textContent = copy(films[i].label);
    });
    get(".kf-choices i").style.transform =
      "translateX(" + 100 * selected + "%)";
    const focus = document.activeElement?.classList.contains("kf-frame");
    frames.forEach((el, i) => {
      const active = i === modulo(destination, 9);
      el.classList.toggle("kf-projector", active);
      el.tabIndex = active ? 0 : -1;
      if (active) el.removeAttribute("aria-hidden");
      else el.setAttribute("aria-hidden", "true");
      el.setAttribute(
        "aria-label",
        t(active ? "播放：" : "切换至：", active ? "Play: " : "Select: ") +
          copy(films[i % 3].title),
      );
    });
    if (focus) get(".kf-projector").focus({ preventScroll: true });
  }
  function move(delta) {
    resetLight();
    destination += delta;
    selected = modulo(destination);
    if (delta) caption();
    settle();
  }
  function translate() {
    prev.setAttribute("aria-label", t("上一部", "Previous film"));
    next.setAttribute("aria-label", t("下一部", "Next film"));
    get(".kf-kicker").textContent = t("01　/　精选作品", "01　/　WORK");
    get(".kf-hint").textContent = t(
      "←　拖动胶片切换　→",
      "←　DRAG TO BROWSE　→",
    );
    get(".kf-date").textContent = t(
      "B 站播放前三　/　2026.12.22",
      "TOP VIEWS　/　22 DEC 2026",
    );
    caption();
    translatePlayer();
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  tabs.forEach(
    (tab, i) =>
      (tab.onclick = () =>
        i === selected ? playFilm(i) : move(modulo(i - selected + 1) - 1)),
  );
  window.addEventListener("kl-language", (e) => {
    english = e.detail === "en";
    translate();
  });
  section.addEventListener("keydown", (e) => {
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      !["ArrowLeft", "ArrowRight"].includes(e.key)
    )
      return;
    e.preventDefault();
    move(e.key === "ArrowLeft" ? -1 : 1);
    if (e.target.closest(".kf-choices"))
      tabs[selected].focus({ preventScroll: true });
  });
  frames.forEach((el, i) => {
    el.onclick = (e) => {
      if (e.detail && blockClick) return;
      if (el === get(".kf-projector")) playFilm(selected);
      else move(modulo(i - destination + 4, 9) - 4);
    };
  });
  function resetLight() {
    track.style.removeProperty("--beam-x");
    track.style.removeProperty("--beam-y");
  }
  booth.onpointerleave = resetLight;
  booth.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    blockClick = false;
    drag = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      origin: pos,
      el: e.target.closest(".kf-frame") || booth,
      step: track.offsetWidth,
    };
    drag.el.setPointerCapture(e.pointerId);
  };
  booth.onpointermove = (e) => {
    if (!drag && e.pointerType === "mouse" && !reduced.matches) {
      const frame = e.target.closest(".kf-projector");
      if (!frame) return resetLight();
      const bounds = frame.getBoundingClientRect();
      track.style.setProperty(
        "--beam-x",
        ((e.clientX - bounds.left) / bounds.width - 0.5) * 148 + "%",
      );
      track.style.setProperty(
        "--beam-y",
        ((e.clientY - bounds.top) / bounds.height - 0.5) * 91 + "%",
      );
    }
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (
      !blockClick &&
      (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - drag.y))
    )
      return;
    blockClick = true;
    resetLight();
    booth.classList.add("dragging");
    cancelAnimationFrame(frameId);
    frameId = 0;
    pos = drag.origin - Math.max(-1.2, Math.min(1.2, dx / drag.step));
    paint();
  };
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x;
    if (blockClick)
      move(
        e.type === "pointerup" && Math.abs(dx) > Math.min(52, drag.step * 0.12)
          ? -Math.sign(dx)
          : 0,
      );
    drag = null;
    booth.classList.remove("dragging");
  }
  booth.onpointerup =
    booth.onpointercancel =
    booth.onlostpointercapture =
      release;
  function preload() {
    films.forEach((film, k) => {
      const img = new Image();
      img.alt = "";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.onload = () =>
        frames.forEach((el, i) => {
          if (i % 3 !== k) return;
          const pic = el.querySelector(".kf-picture");
          pic.prepend(img.cloneNode());
          pic.classList.add("has-poster");
        });
      img.src =
        "https://i1.hdslb.com/bfs/archive/" +
        film.poster +
        ".jpg@672w_378h_1c.webp";
    });
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        preload();
        observer.disconnect();
      }
    },
    { rootMargin: "900px 0px" },
  );
  observer.observe(section);
  translate();
  paint();
  addEventListener("resize", paint, { passive: true });
})();
