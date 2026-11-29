/* ============================================================
   compare-reviews.js  –  Critic vs Player comparison page
   Repo: Group-1  |  RatingHub custom build
   ============================================================ */
(function () {
  "use strict";

  /* ── helpers pulled from GameHubUI ─────────────────────── */
  function esc(s) {
    return window.GameHubUI ? window.GameHubUI.escapeHtml(String(s ?? "")) : String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function scoreClass(s) {
    if (window.GameHubUI) return window.GameHubUI.getScoreClass(s);
    const n = Number(s);
    if (n >= 9) return "score-masterpiece";
    if (n >= 8) return "score-great";
    if (n >= 7) return "score-good";
    if (n >= 5) return "score-mixed";
    return "score-bad";
  }
  function fmtScore(s) {
    if (window.GameHubUI) return window.GameHubUI.formatScore(s);
    return Number(s).toFixed(1);
  }
  function verdictLabel(avg) {
    if (window.GameHubUI) return window.GameHubUI.getVerdictLabel(avg);
    if (avg >= 9.5) return "Transcendent";
    if (avg >= 9)   return "Masterpiece";
    if (avg >= 8)   return "Great";
    if (avg >= 7)   return "Good";
    if (avg >= 6)   return "Decent";
    if (avg >= 5)   return "Mediocre";
    if (avg >= 3)   return "Bad";
    return "Unbearable";
  }
  function fmtDate(ts) {
    if (window.GameHubUI) return window.GameHubUI.formatDate(ts);
    if (!ts) return "";
    try { return new Date(ts).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }); }
    catch { return String(ts); }
  }

  /* ── render one review card ─────────────────────────────── */
  function reviewCardHtml(r, isCritic) {
    const pros = (r.pros || []).map(p => `<span class="tag-pro">+ ${esc(p)}</span>`).join("");
    const cons = (r.cons || []).map(c => `<span class="tag-con">– ${esc(c)}</span>`).join("");
    const outletHtml = r.outlet ? `<span class="chip">${esc(r.outlet)}</span>` : "";
    const platformHtml = r.platform ? `<span class="chip">${esc(r.platform)}</span>` : "";
    const dateHtml = r.createdAt ? `<span class="muted" style="font-size:.8rem;">${esc(fmtDate(r.createdAt))}</span>` : "";
    const tagsHtml = (pros || cons) ? `<div class="review-tags" style="margin-top:.6rem;">${pros}${cons}</div>` : "";

    return `
      <article class="review-card" style="margin-bottom:1rem;">
        <div class="review-card-head">
          <div style="display:flex;align-items:flex-start;gap:.85rem;">
            <div class="review-score-pill ${scoreClass(r.score)}">${esc(fmtScore(r.score))}</div>
            <div style="flex:1;min-width:0;">
              <h4 class="review-headline">${esc(r.headline || "(No headline)")}</h4>
              <div class="review-author-line" style="display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .5rem;margin-top:.25rem;">
                <strong>${esc(r.author || "Anonymous")}</strong>
                ${outletHtml}
                ${platformHtml}
                ${dateHtml}
              </div>
            </div>
          </div>
        </div>
        ${r.body ? `<p class="review-body">${esc(r.body)}</p>` : ""}
        ${tagsHtml}
      </article>`;
  }

  /* ── render one column ──────────────────────────────────── */
  function renderColumn(opts) {
    const { listId, avgId, verdictId, countId, reviews, isCritic } = opts;
    const count = reviews.length;
    const avg   = count
      ? reviews.reduce((s, r) => s + Number(r.score || 0), 0) / count
      : null;

    /* avg score badge */
    const avgEl = document.getElementById(avgId);
    if (avgEl) {
      avgEl.textContent  = avg === null ? "—" : avg.toFixed(1);
      avgEl.className    = `score-badge-lg${avg !== null ? " " + scoreClass(avg) : ""}`;
    }

    /* verdict */
    const verdictEl = document.getElementById(verdictId);
    if (verdictEl) verdictEl.textContent = avg === null ? "No reviews yet" : verdictLabel(avg);

    /* count line */
    const countEl = document.getElementById(countId);
    if (countEl) {
      countEl.textContent = count
        ? `Based on ${count} ${isCritic ? "critic" : "player"} review${count === 1 ? "" : "s"}`
        : `No ${isCritic ? "critic" : "player"} reviews for this game yet.`;
    }

    /* cards */
    const listEl = document.getElementById(listId);
    if (listEl) {
      if (count === 0) {
        listEl.innerHTML = `
          <div class="empty-state" style="padding:2.5rem 1rem;text-align:center;">
            <p class="muted">No ${isCritic ? "critic" : "player"} reviews for this game yet.</p>
          </div>`;
      } else {
        listEl.innerHTML = reviews.map(r => reviewCardHtml(r, isCritic)).join("");
      }
    }
  }

  /* ── main page loader ───────────────────────────────────── */
  async function loadPage() {
    const params = new URLSearchParams(location.search);
    const id     = params.get("id") || "";

    if (!id) {
      document.getElementById("gameNotFound").hidden = false;
      return;
    }

    let game = null;
    try {
      const result = await window.GameHubStorage.getGameById(id);
      game = result ? result.game : null;
    } catch (e) {
      console.error("[compare-reviews] getGameById error:", e);
    }

    if (!game) {
      document.getElementById("gameNotFound").hidden = false;
      return;
    }

    /* show content */
    document.getElementById("compareContent").hidden = false;

    /* hero */
    document.title = `${game.title} – Critic vs Player Reviews // RatingHub`;
    const titleEl  = document.getElementById("compareGameTitle");
    if (titleEl) titleEl.textContent = game.title;

    const bannerEl = document.getElementById("compareHeroBannerImg");
    if (bannerEl) bannerEl.src = game.bannerImage || game.coverImage || "";

    const coverEl  = document.getElementById("compareCoverImg");
    if (coverEl)  coverEl.src = game.coverImage  || "";

    const backLink = document.getElementById("backToGameLink");
    if (backLink) backLink.href = `game.html?id=${encodeURIComponent(game.id)}`;

    /* data source footer */
    const footerEl = document.getElementById("dataSourceFooter");
    if (footerEl) {
      try {
        const { source } = await window.GameHubStorage.getGameById(id);
        footerEl.textContent = `Data source: ${source || "local"}`;
      } catch { footerEl.textContent = "Data source: local"; }
    }

    /* ── critic reviews ────────────────────────────────── */
    const criticReviews = Array.isArray(game.criticReviews) ? game.criticReviews : [];

    renderColumn({
      listId    : "criticList",
      avgId     : "criticAvgScore",
      verdictId : "criticVerdictLabel",
      countId   : "criticCountLabel",
      reviews   : criticReviews,
      isCritic  : true,
    });

    /* ── player reviews (seeded + localStorage) ─────────── */
    // Seeded reviews live in game.reviews[]
    const seededPlayerReviews = Array.isArray(game.reviews) ? game.reviews : [];

    // Also pull any additional reviews stored to localStorage by GameHubStorage
    let extraReviews = [];
    try {
      const raw = localStorage.getItem("ratinghub.data.v1");
      if (raw) {
        const stored = JSON.parse(raw);
        const gamesArr = stored.games || stored;
        if (Array.isArray(gamesArr)) {
          const storedGame = gamesArr.find(g => g.id === game.id);
          if (storedGame && Array.isArray(storedGame.reviews)) {
            // Merge: add reviews not already in seededPlayerReviews (by id)
            const seededIds = new Set(seededPlayerReviews.map(r => r.id));
            extraReviews = storedGame.reviews.filter(r => !seededIds.has(r.id));
          }
        }
      }
    } catch (e) {
      console.warn("[compare-reviews] localStorage merge error:", e);
    }

    const allPlayerReviews = [...seededPlayerReviews, ...extraReviews];

    renderColumn({
      listId    : "playerList",
      avgId     : "playerAvgScore",
      verdictId : "playerVerdictLabel",
      countId   : "playerCountLabel",
      reviews   : allPlayerReviews,
      isCritic  : false,
    });
  }

  /* ── boot ───────────────────────────────────────────────── */
  document.addEventListener("DOMContentLoaded", async () => {
    if (window.GameHubUI && window.GameHubUI.initSharedChrome) {
      window.GameHubUI.initSharedChrome({ onDataRefresh: loadPage });
    }
    if (window.GameHubUI && window.GameHubUI.updateNavbarIndicators) {
      window.GameHubUI.updateNavbarIndicators();
    }
    await loadPage();
  });
})();
