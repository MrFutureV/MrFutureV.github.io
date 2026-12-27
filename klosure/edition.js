(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => Array.from(document.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const langBtn = $(".language"),
    menu = $(".menu"),
    nav = $("#nav"),
    sound = $(".listen"),
    audio = $("#bgm");
  let en = false,
    video = false,
    want = true;
  function store(k, v) {
    try {
      localStorage.setItem("kl-edition-" + k, v);
    } catch {}
  }
  function recall(k) {
    try {
      return localStorage.getItem("kl-edition-" + k);
    } catch {}
  }
  function menuState(open) {
    menu.setAttribute("aria-expanded", open);
    nav.classList.toggle("visible", open);
  }
  menu.onclick = () => menuState(!nav.classList.contains("visible"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) menuState(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") menuState(false);
  });
  function sync() {
    const on = !audio.paused;
    sound.setAttribute("aria-pressed", on);
    sound.setAttribute(
      "aria-label",
      en
        ? on
          ? "Pause soundtrack"
          : "Play soundtrack"
        : on
          ? "暂停配乐"
          : "播放配乐",
    );
    sound.title = (en ? "Original score" : "原创配乐") + " / Afterglow";
    $(".soundLabel").textContent = on ? "SOUND ON" : "SOUND OFF";
  }
  const originalTitle = document.title;
  function translate(v) {
    en = v;
    document.documentElement.lang = v ? "en" : "zh-CN";
    document.title = en
      ? "Klosure — Gaming, language & creative technology"
      : originalTitle;
    all("[data-en]").forEach((el) => {
      if (!el.dataset.zh) el.dataset.zh = el.textContent;
      el.textContent = en ? el.dataset.en : el.dataset.zh;
    });
    if (!en)
      $(".identity p").innerHTML =
        '海外游戏社区运营<span class="sep"> · </span><br class="br">双语内容创作 · AI 自动化';
    all(".statsLine b").forEach(
      (el) => (el.textContent = en ? el.dataset.us : el.dataset.cn),
    );
    all(".resume").forEach((el) => {
      el.href = en ? "media/resume-en.pdf" : "media/resume.pdf";
      el.download = en ? "Klosure-EN.pdf" : "Klosure-CV.pdf";
    });
    langBtn.setAttribute("aria-label", en ? "切换到中文" : "Switch to English");
    menu.setAttribute("aria-label", en ? "Navigation menu" : "菜单");
    $("#mailcopy").setAttribute(
      "aria-label",
      en ? "Copy email address" : "复制邮箱",
    );
    $(".feature").setAttribute(
      "aria-label",
      en ? "Play featured film: The rat race" : "播放代表作：内卷",
    );
    sync();
    window.dispatchEvent(
      new CustomEvent("kl-language", { detail: en ? "en" : "zh" }),
    );
  }
  langBtn.onclick = () => {
    translate(!en);
    store("language", en ? "en" : "zh");
  };
  translate(recall("language") === "en");
  const dateFormat = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  function tick() {
    $("time").textContent = dateFormat.format(new Date());
  }
  tick();
  setInterval(tick, 1000);
  $(".feature").onclick = () => window.playFilm(0);
  $(".wave").innerHTML = [8, 15, 22, 13, 17, 9, 14]
    .map(
      (h, i) => '<i style="--len:' + h + "px;--delay:-" + i * 257 + 'ms"></i>',
    )
    .join("");
  want = recall("sound") !== "off";
  audio.volume = 0.27;
  audio.onplaying = audio.onpause = sync;
  function start() {
    if (want && !video && audio.paused) audio.play().catch(sync);
  }
  sound.onclick = () => {
    want = audio.paused;
    store("sound", want ? "on" : "off");
    if (want) start();
    else audio.pause();
  };
  window.addEventListener("kl-video", (e) => {
    video = e.detail;
    if (video) audio.pause();
    else start();
  });
  function unlock(e) {
    if (
      !e.target.closest(
        ".listen,.feature,dialog,.kf-projector,.st-clip,.kf-watch,.kf-article-title",
      )
    )
      start();
  }
  for (const ev of ["pointerdown", "keydown", "touchend", "click"])
    document.addEventListener(ev, unlock, { passive: true });
  start();
  let toast;
  $("#mailcopy").onclick = async () => {
    const email = $("#mailcopy span").textContent;
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents($("#mailcopy span"));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      try {
        ok = document.execCommand("copy");
      } catch {}
    }
    $("#alert").textContent = ok
      ? en
        ? "Email copied"
        : "邮箱已复制"
      : en
        ? "Select and copy the address"
        : "请选中邮箱复制";
    clearTimeout(toast);
    toast = setTimeout(() => ($("#alert").textContent = ""), 2100);
  };
  const home = $("#home"),
    foot = $("#contact"),
    vista = $(".vista"),
    signature = $(".signature"),
    spark = $(".spark"),
    intro = $(".introLabel svg"),
    wall = $(".footArt");
  let scheduled = false;
  function layout() {
    const h = home.clientHeight,
      y = Math.max(0, scrollY),
      q = Math.min(1, y / h);
    const dock = y > h * 0.95 ? $("#listenDock") : $(".soundSpot");
    if (sound.parentElement !== dock) dock.append(sound);
    if (!reduce.matches) {
      if (y < h + 100) {
        signature.style.transform =
          "translate3d(0," + -y * 0.15 + "px,0) scale(" + (1 - q * 0.07) + ")";
        signature.style.opacity = Math.max(0, 1 - 2.1 * q);
        vista.style.transform =
          "translate3d(0," + y * 0.13 + "px,0) scale(" + (1 + q * 0.06) + ")";
        spark.style.rotate = q * 180 + "deg";
      }
      if (q > 0 && y < 3 * h) {
        const pct = Math.max(-1, Math.min(1, (y - h) / h));
        intro.style.transform = "rotate(" + pct * 120 + "deg)";
        $(".phones").style.transform =
          "translateY(" + pct * 26 + "px) rotate(" + (pct * 29 - 6) + "deg)";
      }
      const top = foot.getBoundingClientRect().top;
      if (top <= innerHeight)
        wall.style.transform =
          "translate3d(0," +
          (innerHeight - top - foot.clientHeight) * 0.09 +
          "px,0)";
    }
    scheduled = false;
  }
  function requestLayout() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(layout);
    }
  }
  layout();
  for (const evt of ["scroll", "resize", "pageshow"])
    window.addEventListener(evt, requestLayout, { passive: true });
  // After a swipe, some touch browsers deliver a stationary pointer pair but
  // suppress the following click. Recover only a short tap on the same button.
  for (const region of [$("#work"), $("#lab")]) {
    let tap, pending, recovered;
    const cancel = () => {
      clearTimeout(pending);
      tap = recovered = null;
    };
    region.addEventListener(
      "pointerdown",
      (e) => {
        cancel();
        const button = e.target.closest("button");
        if (e.pointerType === "touch" && e.isPrimary && button)
          tap = {
            button,
            id: e.pointerId,
            x: e.clientX,
            y: e.clientY,
            time: e.timeStamp,
          };
      },
      true,
    );
    region.addEventListener("pointercancel", cancel, true);
    region.addEventListener(
      "pointermove",
      (e) => {
        if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 6)
          tap = null;
      },
      true,
    );
    region.addEventListener(
      "pointerup",
      (e) => {
        const t = tap;
        tap = null;
        if (
          !t ||
          t.id !== e.pointerId ||
          e.timeStamp - t.time > 480 ||
          Math.hypot(e.clientX - t.x, e.clientY - t.y) > 6 ||
          !t.button.contains(document.elementFromPoint(e.clientX, e.clientY))
        )
          return;
        pending = setTimeout(() => {
          if (!t.button.isConnected || document.querySelector("dialog[open]"))
            return;
          recovered = t.button;
          t.button.click();
        }, 110);
      },
      true,
    );
    region.addEventListener(
      "click",
      (e) => {
        if (e.detail === 0) return;
        if (recovered === e.target.closest("button") && recovered) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
        cancel();
      },
      true,
    );
  }
  const fade = new IntersectionObserver(
    (events) =>
      events.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        fade.unobserve(target);
        if (!reduce.matches) {
          target.animate(
            [
              { opacity: 0, transform: "translate3d(0,24px,0)" },
              { opacity: 1, transform: "translate3d(0,0,0)" },
            ],
            { duration: 800, easing: "cubic-bezier(.16,.75,.2,1)" },
          );
        }
      }),
    { threshold: 0.05 },
  );
  all(".introText,.statsLine>div,.st-label,.footMain").forEach((el) =>
    fade.observe(el),
  );
})();
