document.addEventListener("DOMContentLoaded", () => {
  const data = window.STREAMAPD_DATA;

  // 0. Prevent empty placeholder links from navigating before URLs are filled in
  document.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", (e) => {
      if (!a.getAttribute("href")) {
        e.preventDefault();
      }
    });
  });

  // 1. Mobile Navigation Toggle
  const menuBtn = document.querySelector(".menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuBtn && mainNav) {
    menuBtn.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Video Player Overlay + Chapter Sync
  const video = document.getElementById("demo-player");
  const playOverlay = document.getElementById("video-play");
  const chapterWrap = document.getElementById("video-chapters");

  if (video && playOverlay) {
    video.controls = false;
    const startPlayback = () => {
      video.controls = true;
      video.play().catch(() => {});
    };
    const syncPlayBtn = () => {
      const playing = !video.paused && !video.ended;
      playOverlay.hidden = playing;
      if (playing) video.controls = true;
    };
    playOverlay.addEventListener("click", startPlayback);
    video.addEventListener("click", () => {
      if (!video.controls) startPlayback();
    });
    video.addEventListener("play", syncPlayBtn);
    video.addEventListener("pause", syncPlayBtn);
    video.addEventListener("ended", syncPlayBtn);
  }

  if (video && chapterWrap && data.chapters) {
    const chBtns = data.chapters.map((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      if (idx === 0) btn.className = "is-current";
      btn.innerHTML = `<span>${ch.stamp}</span>${ch.label}`;
      btn.addEventListener("click", () => {
        video.controls = true;
        video.currentTime = ch.time;
        video.play().catch(() => {});
      });
      chapterWrap.appendChild(btn);
      return { btn, time: ch.time };
    });

    video.addEventListener("timeupdate", () => {
      const t = video.currentTime;
      let activeIdx = 0;
      for (let i = 0; i < chBtns.length; i++) {
        if (t + 0.25 >= chBtns[i].time) activeIdx = i;
      }
      chBtns.forEach((c, i) => c.btn.classList.toggle("is-current", i === activeIdx));
    });
  }

  // 3. Interactive Benchmark Bar Chart
  const pillsWrap = document.getElementById("bench-pills");
  const barsStage = document.getElementById("bars-stage");
  const barsLabels = document.getElementById("bars-labels");
  const chartTitle = document.getElementById("chart-title");

  if (pillsWrap && barsStage && barsLabels && data.benchmarks) {
    const MAX_BAR_PX = 205;

    const colRefs = data.models.map((m) => {
      const col = document.createElement("div");
      col.className = "bar-col";
      col.innerHTML = `
        <div class="bar-meta">
          <img src="${m.icon}" alt="${m.name}" />
          <div class="bar-score">--</div>
          <div class="bar-gain"></div>
        </div>
        <div class="bar-stack">
          ${m.ours ? `<div class="bar-seg-gain" style="background:${m.cTop};"></div>` : ""}
          <div class="bar-seg-base" style="background:${m.ours ? m.cBase : "var(--bar-neutral)"};"></div>
        </div>
      `;
      barsStage.appendChild(col);

      const lbl = document.createElement("div");
      lbl.className = "bar-lbl";
      lbl.innerHTML = `${m.name}<span>${m.sub}</span>`;
      barsLabels.appendChild(lbl);

      return {
        m,
        scoreEl: col.querySelector(".bar-score"),
        gainEl: col.querySelector(".bar-gain"),
        stackEl: col.querySelector(".bar-stack"),
        segGain: col.querySelector(".bar-seg-gain"),
        segBase: col.querySelector(".bar-seg-base")
      };
    });

    const fmt = (v, d) => {
      const f = Math.pow(10, d);
      return (Math.round((v + Number.EPSILON) * f) / f).toFixed(d);
    };

    const selectBenchmark = (id) => {
      Array.from(pillsWrap.children).forEach((b) => {
        b.classList.toggle("active", b.dataset.id === id);
      });

      const b = data.benchmarks.find((x) => x.id === id) || data.benchmarks[0];
      if (chartTitle) {
        chartTitle.textContent = b.id === "overall" ? "Overall performance" : `${b.name} performance`;
      }
      const span = b.max - b.min;
      const toH = (val) => Math.max(8, ((val - b.min) / span) * MAX_BAR_PX);

      colRefs.forEach((ref, idx) => {
        const total = b.vals[idx];
        const totalH = toH(total);
        ref.scoreEl.textContent = fmt(total, b.decimals);
        ref.stackEl.style.height = `${totalH.toFixed(1)}px`;

        if (ref.m.ours) {
          const baseVal = b.base[idx];
          const diff = Number(fmt(total, b.decimals)) - Number(fmt(baseVal, b.decimals));
          const sign = diff >= 0 ? "+" : "";
          ref.gainEl.textContent = `${sign}${fmt(diff, b.decimals)}`;
          const baseH = Math.min(totalH, Math.max(6, ((baseVal - b.min) / span) * MAX_BAR_PX));
          const gainH = Math.max(0, totalH - baseH);
          ref.segBase.style.height = `${baseH.toFixed(1)}px`;
          ref.segBase.textContent = baseH >= 20 ? fmt(baseVal, b.decimals) : "";
          ref.segGain.style.height = `${gainH.toFixed(1)}px`;
        } else {
          ref.gainEl.textContent = "";
          ref.segBase.style.height = `${totalH.toFixed(1)}px`;
        }
      });
    };

    data.benchmarks.forEach((b) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "bench-pill";
      pill.dataset.id = b.id;
      pill.textContent = b.name;
      pill.addEventListener("click", () => selectBenchmark(b.id));
      pillsWrap.appendChild(pill);
    });

    selectBenchmark("overall");
  }

  // 4. BibTeX Copy
  const copyBtn = document.getElementById("copy-citation");
  const bibCode = document.getElementById("bibtex-code");
  if (copyBtn && bibCode) {
    const labelSpan = copyBtn.querySelector("span");
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bibCode.textContent.trim());
        if (labelSpan) {
          const prev = labelSpan.textContent;
          labelSpan.textContent = "Copied";
          setTimeout(() => { labelSpan.textContent = prev; }, 1600);
        }
      } catch (_) {}
    });
  }

  // 5. Native <dialog> Lightbox for Figures
  const dialog = document.getElementById("figure-dialog");
  const dialogImg = document.getElementById("dialog-image");
  const dialogCap = document.getElementById("figure-dialog-caption");
  const closeDialogBtn = document.getElementById("close-figure");

  const openLightbox = (src, caption, alt) => {
    if (!dialog || !dialogImg) return;
    dialogImg.src = src;
    dialogImg.alt = alt || caption || "";
    if (dialogCap) dialogCap.textContent = caption || "";
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  };

  document.querySelectorAll("[data-figure]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(btn.dataset.figure, btn.dataset.caption, btn.dataset.caption);
    });
  });

  document.querySelectorAll("img.zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      openLightbox(img.getAttribute("src"), img.dataset.caption || img.alt, img.alt);
    });
  });

  if (closeDialogBtn && dialog) {
    closeDialogBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
});
