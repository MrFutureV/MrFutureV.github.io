/* Klosure · Evidence desk. Local snapshots and calculations; no live account access. */
(() => {
  const init = () => {
    const root = document.querySelector("#lab");
    if (!root || root.querySelector(".klab-heading")) return;

    const data = [
      {
        views: 157840,
        comments: 58,
        title: [
          "美国热点事件的中国视角",
          "U.S. news from a Chinese perspective",
        ],
      },
      {
        views: 150785,
        comments: 357,
        title: [
          "给加州老哥来了点中国震撼",
          "A culture shock for my California friend",
        ],
      },
    ];
    const rates = data.map((d) => (d.comments * 1000) / d.views);
    const ratios = [
      rates,
      data.map((d) => d.views),
      data.map((d) => d.comments),
    ];
    const obsShots = ["received-spout", "offline", "back", "cleared-spout"];
    const ref = (href, text) =>
      '<a href="' +
      href +
      '" target="_blank" rel="noopener noreferrer">' +
      text +
      " ↗</a>";
    const indices = [0, 0, 0, 0];
    let english = document.documentElement.lang.toLowerCase().startsWith("en");
    let current = 0;
    let study,
      replay,
      cropPos = 50;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const t = (zh, en) => (english ? en : zh);
    const q = (selector) => root.querySelector(selector);
    const qa = (selector) => [...root.querySelectorAll(selector)];
    const count = (n) => n.toLocaleString("en-US");
    const obsDir = "https://github.com/henjicc/say-it/issues/";
    const cases = () => [
      {
        tab: t("内容分析", "Analytics"),
        tag: "DOUYIN / 2026.07.16",
        title: t(
          "看得多，聊得也多吗？",
          "Do more views mean more conversation?",
        ),
        body: t(
          "我从「加州老哥」系列的 11 条视频中选出播放最高的两条。只看播放，热点话题略胜一筹；把评论数折算到每千次播放，文化差异才是更能引发讨论的那条。",
          "I compared the two most watched clips in an 11-part Douyin series. The news story led on views. Normalising comments per 1,000 views revealed a stronger conversation around culture shock.",
        ),
        note: t(
          "下一轮想用相近时长对比餐费和房租。两条样本只提供选题线索，不能证明因果。",
          "Next test: compare food costs and rent at similar runtimes. Two observations suggest a direction, not causation.",
        ),
        tools: t("评论数 ÷ 播放量 × 1,000", "Comments ÷ views × 1,000"),
        options: t(
          ["每千播放评论", "播放量", "评论数"],
          ["Comments / 1K", "Views", "Comments"],
        ),
        id: "chart",
        label: t("对比指标", "Compare metrics"),
      },
      {
        tab: t("双语制作", "Bilingual edits"),
        tag: "APEX / 00:02:54",
        title: t(
          "换成竖屏，字幕还在吗？",
          "Will the subtitles survive a vertical cut?",
        ),
        body: t(
          "我用 faster-whisper 标记对白，校对中英字幕，再用 FFmpeg 输出横竖版。试试把这帧里的「抖音，就叫抖音」直接裁成竖屏，看哪一行先被切掉。",
          "I timestamp speech with faster-whisper, edit both languages and render with FFmpeg. Crop this frame to portrait and watch what happens to “Douyin, that’s called Douyin.”",
        ),
        note: t(
          "Node.js 和 CDP 预填七个平台的草稿。我逐一检查构图、封面和字幕，再决定是否发布。",
          "Node.js and CDP prefill drafts for seven platforms. I check framing, covers and captions before publishing.",
        ),
        tools: t(
          "成片原帧 · 竖版为构图演示",
          "Original frame · portrait layouts simulated",
        ),
        options: t(
          ["16:9 原片", "9:16 裁切", "保留双语"],
          ["16:9 source", "9:16 crop", "Keep both"],
        ),
        id: "crop",
        label: t("选择构图", "Select framing"),
      },
      {
        tab: "Say It",
        tag: "OBS / SPOUT2",
        title: t(
          "断线之后，上一句还在吗？",
          "What stays on screen when a stream drops?",
        ),
        body: t(
          "为了让观众看见翻译，又不挡住玩家视野，我用 Spout2 把双语字幕单独送进 OBS，再用模拟信号测试断线、重连和主动停止。",
          "I built a Spout2 prototype that feeds a separate caption layer into OBS, keeping subtitles off the player’s screen. I then tested signal loss, reconnection and manual stops.",
        ),
        note: t(
          "这里是四张本地测试截图。棋盘格表示透明区域，不能据此推断线上直播稳定性。",
          "These are four local captures. The checkerboard reveals transparency. This is not a live reliability benchmark.",
        ),
        tools:
          t("功能提案", "Proposals") +
          "　" +
          [7, 18, 30].map((id) => ref(obsDir + id, "#" + id)).join("　"),
        options: t(
          ["正常显示", "断线", "重连", "主动清空"],
          ["Live", "Drop", "Reconnect", "Clear"],
        ),
        id: "obs",
        label: t("选择测试状态", "Choose test state"),
      },
      {
        tab: "DeskZero",
        tag: "RUST / 5F56C24B",
        title: t(
          "启动器背后，是哪款游戏？",
          "Which game is hiding behind the launcher?",
        ),
        body: t(
          "《无畏契约》的快捷方式指向 Riot 启动器。我在个人 Fork 里修改识别逻辑，从启动参数提取产品标识，让 DeskZero 查到真正的游戏封面。",
          "The VALORANT shortcut pointed to Riot’s launcher. In my fork I changed the lookup to extract the product from the launch arguments and match the actual game.",
        ),
        note: t(
          "国际服和 WeGame 版都成功缓存封面。本轮本地测试通过：前端 27 项、Rust 57 项。",
          "Both international and WeGame editions cached covers. This local build passed 27 frontend and 57 Rust tests.",
        ),
        tools: ref(
          "https://github.com/MrFutureV/DeskZero/commit/5f56c24b8308eca1126241afbf91eda6283e4b54",
          t("个人 Fork · 查看提交", "Personal fork · commit"),
        ),
        options: t(["修复后", "修复前"], ["After", "Before"]),
        id: "lookup",
        label: t("切换识别方式", "Compare lookup methods"),
      },
    ];

    function exhibit() {
      switch (current) {
        case 0:
          return `<div class="klab-graph">
          ${data
            .map(
              (row, i) => `<div class="klab-row">
            <div class="klab-rname"><span>${t(...row.title)}</span><b></b></div>
            <div class="klab-track"><i></i></div>
          </div>`,
            )
            .join("")}
        </div>`;
        case 1:
          return `<div class="klab-editor"><div class="klab-film">
           <img src="media/proof-dialogue.jpg" alt="${t("Apex 双语画面，抖音，就叫抖音。", "Apex frame with English and Chinese subtitles.")}">
           <div class="klab-frame" aria-hidden="true"></div>
           <span class="klab-reflow">抖音，就叫抖音。<br><span lang="en">Douyin, that’s called Douyin.</span></span>
        </div>
        <label class="klab-pan">${t("移动竖屏取景框", "Pan portrait crop")}<input type="range" min="0" max="100" value="${cropPos}"></label>
        </div>`;
        case 2:
          return `<div><div class="klab-obs-screen">
          ${obsShots.map((path, i) => `<img src="media/${path}.png" alt="${cases()[2].options[i]}" loading="lazy">`).join("")}
        </div><button class="klab-run" type="button"></button></div>`;
        case 3:
          return `<div class="klab-code">
           <code>RiotClientServices.exe</code>
           <code>--launch-product=<strong>valorant</strong></code>
           <span class="klab-arrow" aria-hidden="true">↓</span>
           <b></b>
        </div>`;
      }
    }

    function sync() {
      const i = indices[current];
      const surface = q(".klab-surface");
      surface.dataset.option = i;
      qa(".klab-options button").forEach((btn, j) =>
        btn.setAttribute("aria-pressed", String(i === j)),
      );
      let primary, text;
      switch (current) {
        case 0: {
          const pair = ratios[i];
          qa(".klab-row").forEach((row, j) => {
            row.querySelector("b").textContent = i
              ? count(pair[j])
              : pair[j].toFixed(2);
            row
              .querySelector("i")
              .style.setProperty("--bar", pair[j] / Math.max(...pair));
          });
          primary = i
            ? "+" + count(Math.abs(pair[0] - pair[1]))
            : (rates[1] / rates[0]).toFixed(1) + "×";
          text = t(
            [
              "第二条的评论密度是第一条的 6.4 倍。",
              "第一条多了 7,055 次播放。",
              "第二条多了 299 条评论。",
            ],
            [
              "The second clip drew 6.4 times as many comments per 1,000 views.",
              "More views on the first clip.",
              "More comments on the second clip.",
            ],
          )[i];
          break;
        }
        case 1:
          q(".klab-film").style.setProperty("--pan", cropPos + "%");
          primary = i === 0 ? "16:9" : "9:16";
          text = t(
            [
              "原始画面里，中文在上，英文在下。",
              cropPos === 50
                ? "直接居中裁切，英文超出画幅。"
                : "左右调整取景框，对比两行字幕的可见范围。",
              "缩放画面，在竖屏留白处重新排入双语字幕。",
            ],
            [
              "Chinese above, English below.",
              cropPos === 50
                ? "A centre crop cuts the English line."
                : "Compare subtitle visibility as you move the crop.",
              "Fit the original frame and reset both captions in the space below.",
            ],
          )[i];
          break;
        case 2:
          q(".klab-run").textContent = replay
            ? t("Ⅱ　暂停演示", "Ⅱ　Pause")
            : t("▷　回放四个测试状态", "▷　Replay all four captures");
          qa(".klab-obs-screen img").forEach((img, j) => {
            img.style.opacity = i === j ? "1" : "0";
            img.setAttribute("aria-hidden", String(i !== j));
          });
          primary = "0" + (i + 1);
          text = t(
            [
              "中英双语信号同时可见。",
              "信号中断，旧字幕消失。",
              "重连后新的双语信号抵达。",
              "主动停止后图层恢复透明。",
            ],
            [
              "Both caption tracks are visible.",
              "Signal lost. No stale text remains.",
              "A new bilingual signal arrives.",
              "Manual stop clears the layer.",
            ],
          )[i];
          break;
        case 3:
          q(".klab-code b").textContent = i
            ? t("未匹配", "No match")
            : "VALORANT";
          primary = i ? "—" : "600 × 900";
          text = i
            ? t(
                "只按启动器名称搜索，游戏无法识别。",
                "A launcher name alone cannot identify the game.",
              )
            : t(
                "根据产品标识匹配封面，图示为识别逻辑。",
                "Cached cover size in pixels. Lookup illustrated above.",
              );
      }
      q(".klab-value").textContent = primary;
      q(".klab-caption").textContent = text;
      if (!motion.matches)
        q(".klab-readout").animate(
          [
            { opacity: 0.3, transform: "translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 440, easing: "cubic-bezier(.15,.76,.26,1)" },
        );
    }

    function stopReplay() {
      clearInterval(replay);
      replay = null;
    }
    function runCaptures() {
      if (replay) {
        stopReplay();
        sync();
        return;
      }
      indices[2] = 0;
      replay = setInterval(() => {
        if (++indices[2] === 3) stopReplay();
        sync();
      }, 1500);
      sync();
    }
    function display() {
      stopReplay();
      study?.set(current);
      const example = cases()[current];
      root.dataset.current = current;
      q(".klab-jump span").textContent = t(
        ["对比评论密度", "试剪竖屏画面", "回放字幕信号", "查看识别修复"],
        [
          "Compare comment rates",
          "Try a portrait crop",
          "Replay caption signals",
          "Inspect a lookup fix",
        ],
      )[current];
      q(".klab-specimen").textContent =
        "0" +
        (current + 1) +
        "   /   " +
        ["DENSITY", "FRAME", "SIGNAL", "INDEX"][current];
      qa(".klab-tabs button").forEach((btn, k) => {
        btn.setAttribute("aria-selected", String(k === current));
        btn.tabIndex = k === current ? 0 : -1;
      });
      const panel = q(".klab-panel");
      panel.setAttribute("aria-labelledby", "klab-key-" + current);
      panel.innerHTML = `<div class="klab-copy">
        <div class="klab-id">${example.tag}</div>
        <h3>${example.title}</h3>
        <p>${example.body}</p>
        <p class="klab-note">${example.note}</p>
        <div class="klab-ref">${example.tools}</div>
      </div>
      <div class="klab-surface klab-${example.id}">
        <div class="klab-options" role="group" aria-label="${example.label}">
          ${example.options.map((label, i) => `<button type="button" data-switch="${i}">${label}</button>`).join("")}
        </div>
        <div class="klab-figure">${exhibit()}</div>
        <div class="klab-readout" role="status" aria-atomic="true">
           <span class="klab-value"></span><span class="klab-caption"></span>
        </div>
      </div>`;
      sync();
      if (current === 1)
        q(".klab-pan input").oninput = (e) => {
          cropPos = +e.target.value;
          const switched = indices[1] !== 1;
          indices[1] = 1;
          q(".klab-film").style.setProperty("--pan", cropPos + "%");
          if (
            switched ||
            cropPos === 50 ||
            !q(".klab-film").hasAttribute("data-panned")
          )
            sync();
          q(".klab-film").toggleAttribute("data-panned", cropPos !== 50);
        };
    }

    function build() {
      study?.destroy();
      study = null;
      root.innerHTML = `<div class="klab-stage">
        <div class="klab-intro">
          <span>03　/　${t("AI 实验室", "EXPERIMENTS")}</span>
          <h2 lang="en" id="klab-title">AI <em>Lab</em></h2>
          <button class="klab-jump" type="button"><span></span><i>↓</i></button>
        </div>
        <div class="klab-space">
          <canvas class="klab-sculpture" tabindex="0" role="img" aria-label="${t("粒子雕塑，拖动或按左右方向键旋转", "Particle study. Drag or use the arrow keys to rotate.")}"></canvas>
          <div class="klab-axis" aria-hidden="true"><i>+</i><i>+</i><i>+</i><i>+</i></div>
          <div class="klab-legend"><span class="klab-specimen"></span><span>↔　${t("拖动旋转", "Drag to rotate")}</span></div>
        </div>
      </div>
      <div class="klab-tabs" role="tablist" aria-labelledby="klab-title">
        ${cases()
          .map(
            (entry, k) =>
              `<button type="button" id="klab-key-${k}" data-case="${k}" role="tab" aria-controls="klab-demo"><span>0${k + 1}</span>${entry.tab}</button>`,
          )
          .join("")}
      </div>
      <div id="klab-demo" class="klab-panel" role="tabpanel"></div>`;
      root.setAttribute("aria-labelledby", "klab-title");
      try {
        study = window.makeStudy(q(".klab-sculpture"));
      } catch (error) {
        q(".klab-space").classList.add("klab-no-gl");
        console.warn(error);
      }
      display();
    }
    root.addEventListener("click", (e) => {
      if (e.target.closest(".klab-run")) return runCaptures();
      if (e.target.closest(".klab-jump")) {
        q(".klab-tabs").scrollIntoView({
          block: "start",
          behavior: motion.matches ? "instant" : "smooth",
        });
        q('[aria-selected="true"]').focus({ preventScroll: true });
        return;
      }
      const tab = e.target.closest("[data-case]");
      const option = e.target.closest("[data-switch]");
      if (tab && current !== Number(tab.dataset.case)) {
        current = Number(tab.dataset.case);
        display();
      } else if (option) {
        stopReplay();
        if (current === 1) {
          cropPos = 50;
          q(".klab-pan input").value = 50;
          q(".klab-film").removeAttribute("data-panned");
        }
        indices[current] = Number(option.dataset.switch);
        sync();
      }
    });
    root.addEventListener("keydown", (e) => {
      if (!e.target.closest("[data-case]")) return;
      const next = {
        Home: 0,
        End: 3,
        ArrowLeft: (current + 3) % 4,
        ArrowRight: (current + 1) % 4,
      }[e.key];
      if (!Number.isInteger(next)) return;
      e.preventDefault();
      current = next;
      display();
      q("#klab-key-" + current).focus();
    });
    window.addEventListener("kl-language", ({ detail }) => {
      const next = detail === "en";
      if (next !== english) {
        english = next;
        build();
      }
    });
    build();
  };
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
