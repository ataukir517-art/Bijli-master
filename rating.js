(function () {
  // Agar baad mein Firebase Realtime Database lagana ho to yahan apna URL daalein
  // Example: const DB_URL = "https://bijli-master-default-rtdb.firebaseio.com/ratings.json";
  const DB_URL = "";

  const LOCAL_KEY = "bijli_master_ratings_v1";
  const USER_RATED_KEY = "bijli_master_user_rated_at";

  // Default ratings load/save helpers
  function getLocalData() {
    try {
      const saved = JSON.parse(localStorage.getItem(LOCAL_KEY));
      if (saved && saved.count >= 0) return saved;
    } catch (e) {}
    return { total: 0, count: 0 };
  }

  function saveLocalData(data) {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  }

  // 1. Game ke upar Live Rating Badge add karo
  function createLiveBadge() {
    const headerBadge = document.getElementById("levelBadge");
    if (!headerBadge || document.getElementById("liveRatingBadge")) return;

    const rBadge = document.createElement("button");
    rBadge.id = "liveRatingBadge";
    rBadge.type = "button";
    rBadge.className =
      "text-xs font-bold bg-zinc-800 hover:bg-zinc-700 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-full cursor-pointer transition";
    rBadge.innerHTML = "⭐ --";
    rBadge.title = "Rate Bijli Master";
    rBadge.onclick = () => showRatingPopup(true);

    headerBadge.parentElement.insertBefore(rBadge, headerBadge);
    refreshLiveRating();
  }

  async function refreshLiveRating() {
    const badge = document.getElementById("liveRatingBadge");
    if (!badge) return;

    let total = 0, count = 0;

    if (DB_URL) {
      try {
        const res = await fetch(DB_URL);
        const data = await res.json();
        if (data && typeof data === "object") {
          Object.values(data).forEach((v) => {
            if (v && v.stars >= 1 && v.stars <= 5) {
              total += v.stars;
              count += 1;
            }
          });
        }
      } catch (e) {
        const loc = getLocalData();
        total = loc.total;
        count = loc.count;
      }
    } else {
      const loc = getLocalData();
      total = loc.total;
      count = loc.count;
    }

    if (count > 0) {
      const avg = (total / count).toFixed(1);
      badge.innerHTML = `⭐ ${avg} (${count})`;
    } else {
      badge.innerHTML = "⭐ Rate";
    }
  }

  async function submitRating(stars, feedback) {
    // Local update (turant dikhane ke liye)
    const loc = getLocalData();
    loc.total += stars;
    loc.count += 1;
    saveLocalData(loc);

    // Agar Firebase DB_URL diya hai to online bhi save karo
    if (DB_URL) {
      try {
        await fetch(DB_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            stars: stars,
            feedback: feedback || "",
            time: new Date().toISOString()
          })
        });
      } catch (e) {}
    }

    // Stars Google Analytics mein bhi bhejo, taaki owner tak pahunche
    if (typeof gtag === "function") gtag("event", "game_rating", { stars: stars });

    refreshLiveRating();
  }

  // 2. 5-Star Rating Popup
  function showRatingPopup(manual = false) {
    if (document.getElementById("ratingModal")) return;

    const modal = document.createElement("div");
    modal.id = "ratingModal";
    modal.className =
      "fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4";

    modal.innerHTML = `
      <div class="w-full max-w-xs bg-zinc-900 border border-zinc-700 rounded-2xl p-5 text-center shadow-2xl">
        <div class="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
          ⚡ Bijli Master
        </div>
        <h2 class="text-lg font-bold text-white mb-1">
          ${manual ? "Game kaisa laga?" : "Badhai ho! 🎉"}
        </h2>
        <p class="text-xs text-zinc-400 mb-4">
          ${manual ? "Apni rating dein:" : "Aapne naya milestone paar kar liya! Game ko rate karein:"}
        </p>

        <div id="starRow" class="flex justify-center gap-2 mb-4 text-3xl">
          ${[1, 2, 3, 4, 5]
            .map(
              (n) =>
                `<button type="button" data-star="${n}" class="star-btn text-zinc-600 hover:text-amber-400 transition cursor-pointer">★</button>`
            )
            .join("")}
        </div>

        <input id="rateFeedback" type="text" placeholder="Koi sujhav? (optional)"
          class="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white mb-4 outline-none focus:border-amber-400" />

        <div class="flex gap-2">
          <button id="closeRateBtn" type="button"
            class="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold py-2.5 rounded-xl cursor-pointer">
            Baad mein
          </button>
          <button id="submitRateBtn" type="button" disabled
            class="flex-1 bg-amber-400 disabled:opacity-40 text-zinc-950 text-xs font-bold py-2.5 rounded-xl cursor-pointer">
            Submit ⭐
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    let selected = 0;
    const stars = modal.querySelectorAll(".star-btn");
    const submitBtn = modal.querySelector("#submitRateBtn");

    stars.forEach((btn) => {
      btn.addEventListener("click", () => {
        selected = Number(btn.dataset.star);
        submitBtn.disabled = false;
        stars.forEach((s) => {
          const val = Number(s.dataset.star);
          s.classList.toggle("text-amber-400", val <= selected);
          s.classList.toggle("text-zinc-600", val > selected);
        });
      });
    });

    modal.querySelector("#closeRateBtn").onclick = () => modal.remove();

    submitBtn.onclick = async () => {
      if (!selected) return;
      const fb = modal.querySelector("#rateFeedback").value.trim();
      submitBtn.textContent = "Saving...";
      submitBtn.disabled = true;
      await submitRating(selected, fb);
      modal.innerHTML = `
        <div class="w-full max-w-xs bg-zinc-900 border border-emerald-500/40 rounded-2xl p-5 text-center shadow-2xl">
          <div class="text-3xl mb-2">🙏</div>
          <h3 class="text-base font-bold text-white mb-1">Shukriya!</h3>
          <p class="text-xs text-zinc-300 mb-4">Aapki ${selected}-Star rating save ho gayi.</p>
          <button id="doneRateBtn" class="bg-amber-400 text-zinc-950 text-xs font-bold px-5 py-2 rounded-xl cursor-pointer">
            OK
          </button>
        </div>
      `;
      modal.querySelector("#doneRateBtn").onclick = () => modal.remove();
    };
  }

  // 3. Level 5, 10, 15, 20... paar karne par apne-aap popup dikhao
  function hookNextLevel() {
    if (typeof window.nextLevel !== "function") return;
    const originalNextLevel = window.nextLevel;
    window.nextLevel = function () {
      const completedLevel = (typeof curLevel === "number" ? curLevel : 0) + 1;
      originalNextLevel.apply(this, arguments);

      // Sirf level 10 aur 50 par, aur tabhi jab pehle rating na di ho
      if ((completedLevel === 10 || completedLevel === 50) && getLocalData().count === 0) {
        const lastShown = Number(localStorage.getItem(USER_RATED_KEY) || 0);
        if (lastShown !== completedLevel) {
          localStorage.setItem(USER_RATED_KEY, String(completedLevel));
          setTimeout(() => showRatingPopup(false), 600);
        }
      }
    };
  }

  // Init
  window.addEventListener("load", () => {
    createLiveBadge();
    hookNextLevel();
  });
})();
