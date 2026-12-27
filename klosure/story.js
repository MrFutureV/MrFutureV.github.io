/* Experience / a four-track record. Scroll stays native: the record reads
   the page position. Only a deliberate cue or needle swipe moves the page. */
(() => {
  const root = document.getElementById("story");
  if (!root) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 780px)");
  const q = (s) => root.querySelector(s);
  const qa = (s) => Array.from(root.querySelectorAll(s));
  let en = document.documentElement.lang === "en";
  const t = (cn, us) => (en ? us : cn);
  // RMS samples of the creator's 02:51–02:57 excerpt, normalized for display.
  const samples = [
    54, 56, 23, 37, 16, 52, 52, 16, 35, 29, 24, 22, 27, 18, 16, 45, 37, 36, 40,
    29, 18, 24, 26, 20, 20, 34, 86, 94, 100, 84, 57, 42, 33, 60, 45, 37, 83, 59,
    74, 81, 70, 67, 53, 24, 22, 22, 37, 72, 50, 76, 50, 53, 69, 31, 48, 55, 46,
    37, 19, 18, 15, 23, 17, 18, 40, 76, 34, 63, 83, 55, 21, 18,
  ];
  function clip() {
    return `<button type="button" class="st-clip" aria-label="${t("播放《中国抖音》02:51 处的原片", "Play Discovering Douyin from 02:51")}">
    <span class="st-frame"><img src="media/proof-dialogue.jpg" alt="" width="480" height="270" loading="lazy"><i></i></span>
    <span class="st-audio"><span><b>${t("听原声", "Play excerpt")}</b><time>02:51 ↗</time></span>
    <span class="st-sample" aria-hidden="true">${samples.map((v, i) => `<i style="height:${v}%;--i:${i}"></i>`).join("")}</span></span></button>`;
  }
  function reply() {
    return `<div class="st-reply">
   <div class="st-meta">${t("英文回复示例 · 模拟玩家反馈", "REPLY EXERCISE · SIMULATED FEEDBACK")}</div>
   <blockquote lang="en">“My AI teammate stopped holding position after I rejoined.”</blockquote>
   <details><summary>${t("看我如何追问", "Read my follow-up")}<i aria-hidden="true"></i></summary>
    <p lang="en">“Thanks for flagging this. When you rejoined, did the command still say ‘Hold’ or had it switched to ‘Follow’?”</p>
    <p>${t("先确认界面上的指令，才能分清是重连时指令被重置，还是队友没有执行指令。", "The command shown in the interface helps distinguish a reset from an AI companion ignoring an active order.")}</p>
   </details></div>`;
  }
  function measures(id) {
    const rows =
      id === 2
        ? [
            ["12", t("宣传片译制", "Promos localized")],
            ["5", t("测试期原创视频", "Original test videos")],
            [
              t("120 万+", "1.2M+"),
              t("5 条原创累计播放", "Views on 5 originals"),
            ],
          ]
        : [
            ["3", t("节日主题系列", "Holiday campaigns")],
            [t("18 万+", "180K+"), t("节日内容互动", "Holiday engagements")],
            ["4", t("设计师故事视频", "Designer profiles")],
          ];
    return `<dl class="st-metrics">${rows.map(([value, name], i) => `<div class="${value.includes("+") ? "st-highlight" : ""}" style="--j:${i}"><dt>${name}</dt><dd>${value}</dd></div>`).join("")}</dl>`;
  }
  function tracks() {
    return [
      {
        name: "Klosure",
        year: "2025",
        date: "2025.01 — " + t("至今", "Present"),
        art: "artist",
        legend: "BILINGUAL CREATOR",
        role: t(
          "独立主理人 · 英语游戏对谈",
          "Independent creator · Bilingual gaming interviews",
        ),
        copy: t(
          "在 Apex 和 VRChat 里，我和海外玩家聊工作、房租和各自的生活。一次关于中国抖音的对话，剪成双语视频后有了 42.9 万次播放。听听这句里为什么要保留两次 “Douyin”。",
          "I interview players in Apex and VRChat about work, rent and everyday life. One conversation about Douyin became a bilingual video with 429K views. Listen for the repeated “Douyin” in the captions.",
        ),
        evidence: clip,
      },
      {
        name: "Battle Talent",
        year: "2023",
        date: "2023.11 — 2024.06",
        art: "pad",
        legend: "COMMUNITY",
        role: t(
          "赛梦科技 · 海外社区与社媒运营 · 远程兼职",
          "Saimeng Technology · Community & social · Remote, part-time",
        ),
        copy: t(
          "在 Discord 发布英文公告，向海外玩家追问具体的游戏体验，整理反馈。同时负责 TikTok 日常运营和短视频制作。",
          "I published English announcements on Discord, followed up with players to clarify feedback, and ran the TikTok account, including short-form video production.",
        ),
        evidence: reply,
      },
      {
        name: "Battlefield 2042",
        year: "2021",
        date: "2021.11 — 2021.12",
        art: "horizon",
        legend: "LOCALIZATION",
        role: t(
          "海外社媒运营与视频本地化 · 兼职",
          "International social media & video localization · Part-time",
        ),
        copy: t(
          "面向欧美玩家译制宣传片，调整英文措辞和叙事节奏。测试期间另独立制作了 5 条原创视频，在 TikTok 与 YouTube 累计播放超过 120 万次。",
          "I localized trailers for North American and European audiences, adapting the English copy and pacing. My five original test-phase videos passed 1.2 million views across TikTok and YouTube.",
        ),
        evidence: () => measures(2),
      },
      {
        name: "VALORANT",
        year: "2021",
        date: "2021.08 — 2021.10",
        art: "audio",
        legend: "STORYTELLING",
        role: t(
          "海外社媒运营与内容策划 · 兼职",
          "Social media & editorial planning · Part-time",
        ),
        copy: t(
          "从游戏角色的个性出发，策划了 3 组节日主题内容，累计互动超过 18 万次。另一个系列把镜头转向幕后，讲述游戏设计师的故事。",
          "I built three holiday campaigns around the personalities of the agents, drawing more than 180,000 interactions. A separate video series profiled the designers behind the game.",
        ),
        evidence: () => measures(3),
      },
    ];
  }
  // The outer calibrated ring, four bands and a brushed-steel pickup are vector artwork.
  const arm = `<svg class="st-pickup" aria-hidden="true" viewBox="0 0 150 350" fill="none">
 <defs><linearGradient id="arm-metal" x1="0" y1="0" x2="1" y2=".1"><stop stop-color="#131311"/><stop offset=".16" stop-color="#797871"/><stop offset=".4" stop-color="#fffef5"/><stop offset=".55" stop-color="#aaa99f"/><stop offset=".82" stop-color="#454442"/><stop offset="1" stop-color="#171613"/></linearGradient><radialGradient id="st-bolt" cx=".3" cy=".25" r=".8"><stop stop-color="white"/><stop offset=".56" stop-color="#a6a59b"/><stop offset="1" stop-color="#423f38"/></radialGradient></defs>
 <g transform="rotate(11 110 57)">
 <rect x="93" y="7" width="34" height="68" rx="6" fill="url(#arm-metal)" stroke="#181817" stroke-width="2"/>
 <path d="M93 18h34M93 23h34M93 28h34M93 33h34" stroke="#151515" stroke-width="2"/>
 <path d="M110 57v159q0 24-15 40l-15 18" stroke="#181817" stroke-width="14"/>
 <path d="M110 57v159q0 24-15 40l-15 18" stroke="url(#arm-metal)" stroke-width="11"/>
 <path d="M107 64v152q0 22-15 38l-15 17" stroke="#f6f5ed" stroke-width="2"/>
 <rect x="96" y="87" width="28" height="23" rx="4" fill="url(#arm-metal)"/>
 <circle cx="110" cy="57" r="34" fill="#161615"/><circle cx="110" cy="57" r="29" fill="url(#st-bolt)"/>
 <circle cx="110" cy="57" r="23" fill="#272724"/><circle cx="110" cy="57" r="16" fill="url(#st-bolt)"/><circle cx="110" cy="57" r="7" fill="#1b1b18"/>
 <g transform="translate(83 266) rotate(40)"><rect x="-10" width="20" height="24" fill="url(#arm-metal)"/><path d="M-15 18h30v47h-30z" fill="#191917"/><path d="M-15 57h30v10h-30z" fill="#ff4d25"/><path d="M-10 28h20m-20 6h20m-20 6h20" stroke="#78786f" stroke-width="2"/><path d="M13 24h24l7 16" stroke="#333" stroke-width="5"/></g></g></svg>`;
  let entries,
    buttons,
    disc,
    dial,
    active = -1,
    items = [],
    queued = false;
  function build() {
    items = tracks();
    root.setAttribute("aria-labelledby", "st-heading");
    root.innerHTML = `<div class="st-head">
    <div class="st-label">02　/　${t("个人经历", "CAREER HISTORY")}</div>
    <h2 id="st-heading" lang="en">Experience</h2>
    <a class="resume" href="media/resume${en ? "-en" : ""}.pdf" download="${en ? "Klosure-EN" : "Klosure-CV"}.pdf">${t("下载简历", "Résumé")} ↓</a>
  </div>
  <div class="st-stage">
    <div class="st-player">
      <div class="st-turntable">
        <button type="button" class="st-disc" aria-label="${t("下一段经历，亦可左右拖动", "Next track, or swipe sideways")}">
          <span class="st-grooves"></span><span class="st-light"></span>
          <svg class="st-dial" aria-hidden="true" viewBox="0 0 500 500">
            <defs><path id="st-arc" d="M250 250m-220 0a220 220 0 1 1 440 0a220 220 0 1 1 -440 0"/></defs>
            <circle cx="250" cy="250" r="239" fill="none" stroke="#f5f4eb" stroke-width="5" stroke-dasharray="1 7.34" opacity=".56"/>
            <text><textPath href="#st-arc" textLength="1382">KLOSURE　✳　SELECTED EXPERIENCE　／　2021 — NOW　　 ✳　　 KLOSURE　✳　SELECTED EXPERIENCE　／　2021 — NOW　　 ✳　　 </textPath></text>
          </svg>
          <span class="st-label-art">${items.map((it, i) => `<span class="st-press"><img loading="lazy" decoding="async" src="media/${it.art}.webp" alt=""></span>`).join("")}<span class="st-pin"></span></span>
        </button>
        ${arm}
      </div>
      <div class="st-cueing">
       <div class="st-now" aria-hidden="true"><span class="st-current"></span><span class="st-legend"></span></div>
       <div class="st-tracklist" role="group" aria-label="${t("按项目跳转", "Jump to project")}">${items.map((it, i) => `<button class="st-key" data-step="${i}" aria-label="${it.name}" aria-controls="st-entry-${i}">0${i + 1}</button>`).join("")}</div>
      </div>
    </div>
    <ol class="st-tracks">${items
      .map(
        (it, i) => `<li class="st-cut" id="st-entry-${i}">
     <div class="st-rule"><span>0${i + 1} / 04</span><time>${it.date}</time></div>
     <h3>${it.name}</h3><div class="st-role">${it.role}</div>
     <div class="st-proof"><p>${it.copy}</p>${it.evidence()}</div>
    </li>`,
      )
      .join("")}</ol>
  </div>
  <div class="st-coda"><span class="st-meta">${t("教育经历", "EDUCATION")}</span><b>${t("武汉学院", "Wuhan College")}</b><span>${t("网络与新媒体 · 本科", "BA · Internet and New Media")}</span><span class="st-meta">2016.09 — 2020.06</span></div>`;
    entries = qa(".st-cut");
    buttons = qa(".st-key");
    disc = q(".st-disc");
    dial = q(".st-dial");
    active = -1;
    listenDisc();
    update();
  }
  function setActive(i) {
    if (i === active) return;
    active = i;
    const art = qa(".st-press");
    entries.forEach((entry, j) => {
      entry.classList.toggle("is-playing", j === i);
      art[j].classList.toggle("is-playing", j === i);
      buttons[j].setAttribute("aria-pressed", j === i);
    });
    q(".st-current").textContent = items[i].name;
    q(".st-legend").textContent = items[i].legend;
    q(".st-pickup").style.setProperty("--cue", 3 + i * 3.8 + "deg");
  }
  function update() {
    queued = false;
    const r = root.getBoundingClientRect();
    if (active !== -1 && (r.bottom < 0 || r.top > innerHeight)) return;
    const probe = narrow.matches
      ? Math.max(0.45 * innerHeight, q(".st-player").offsetHeight + 52)
      : Math.min(innerHeight * 0.46, 435);
    let closest = 0;
    const rects = entries.map((el) => el.getBoundingClientRect());
    for (let i = 1; i < rects.length; i++)
      if (rects[i].top < probe) closest = i;
    setActive(closest);
    const reach = Math.max(1, rects[3].bottom - rects[0].top);
    const progress = (probe - rects[0].top) / reach;
    if (!reduced.matches) {
      dial.style.transform = "rotate(" + (progress * 400 - 42) + "deg)";
      disc.style.setProperty("--angle", progress * 235 + "deg");
      q(".st-turntable").style.setProperty(
        "--rise",
        Math.min(
          1,
          Math.max(0, (r.top - innerHeight * 0.26) / (innerHeight * 0.7)),
        ),
      );
    } else {
      dial.style.transform = "none";
      disc.style.setProperty("--angle", "0deg");
      q(".st-turntable").style.setProperty("--rise", 0);
    }
  }
  function schedule() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }
  function seek(i) {
    const next = (i + items.length) % items.length;
    const sticky = q(".st-player"),
      height = sticky.offsetHeight;
    const offset =
      narrow.matches && getComputedStyle(sticky).position === "sticky"
        ? height + 16
        : Math.min(innerHeight * 0.18, 124);
    const y =
      entries[next].getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top: y,
      behavior: reduced.matches ? "instant" : "smooth",
    });
  }
  function listenDisc() {
    let drag = null,
      swiped = false;
    disc.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY };
      swiped = false;
      disc.setPointerCapture(e.pointerId);
    };
    disc.onpointermove = (e) => {
      if (!e.isPrimary) return;
      if (drag) {
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 9) swiped = true;
        if (!reduced.matches)
          disc.style.setProperty(
            "--scrub",
            Math.max(-50, Math.min(50, dx * 0.38)) + "deg",
          );
      } else if (!reduced.matches && e.pointerType === "mouse") {
        const b = disc.getBoundingClientRect();
        disc.style.setProperty(
          "--sheen",
          ((e.clientX - b.left) / b.width - 0.5) * 50 + "deg",
        );
      }
    };
    const release = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (
        e.type === "pointerup" &&
        Math.abs(dx) > 31 &&
        Math.abs(dx) > Math.abs(e.clientY - drag.y)
      ) {
        swiped = true;
        seek(active - Math.sign(dx));
      }
      drag = null;
      disc.style.setProperty("--scrub", "0deg");
    };
    disc.onpointerup =
      disc.onpointercancel =
      disc.onlostpointercapture =
        release;
    disc.onpointerleave = () => disc.style.setProperty("--sheen", "0deg");
    disc.onclick = (e) => {
      if (!swiped || !e.detail) seek(active + 1);
      swiped = false;
    };
  }
  root.addEventListener("click", (e) => {
    const key = e.target.closest("[data-step]");
    if (key) seek(+key.dataset.step);
    if (e.target.closest(".st-clip")) window.playFilm(2, 171);
  });
  root.addEventListener("keydown", (e) => {
    if (
      !e.target.closest(".st-disc,.st-key") ||
      !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
    )
      return;
    e.preventDefault();
    const i = e.target.dataset.step == null ? active : +e.target.dataset.step;
    const dest = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: 3 }[
      e.key
    ];
    seek(dest);
    buttons[(dest + 4) % 4].focus({ preventScroll: true });
  });
  window.addEventListener("kl-language", ({ detail }) => {
    if ((detail === "en") !== en) {
      en = detail === "en";
      build();
    }
  });
  build();
  new ResizeObserver(schedule).observe(root);
  ["scroll", "resize", "pageshow"].forEach((evt) =>
    window.addEventListener(evt, schedule, { passive: true }),
  );
  reduced.addEventListener("change", schedule);
})();
