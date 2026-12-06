{
  const dict = JSON.parse(document.getElementById("i18n").textContent);
  const btn = document.getElementById("lang");
  let lang = "en";
  try { lang = localStorage.getItem("ashmaz-lang") === "ms" ? "ms" : "en"; } catch (e) {}

  const apply = () => {
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll("[data-i]")) {
      const v = dict[el.dataset.i];
      if (v) el.textContent = v[lang] || v.en;
    }
    if (btn) {
      btn.innerHTML = lang === "en" ? "<b>EN</b> / BM" : "EN / <b>BM</b>";
      btn.setAttribute("aria-label", lang === "en" ? dict["lang.label"].en : dict["lang.label"].ms);
    }
  };

  if (btn) btn.addEventListener("click", () => {
    lang = lang === "en" ? "ms" : "en";
    try { localStorage.setItem("ashmaz-lang", lang); } catch (e) {}
    apply();
  });
  if (lang !== "en") apply();

  // Orbit drifts slowly; it stays still for people who prefer less motion.
  const orbit = document.querySelector(".orbit svg");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const setMotion = () => { if (orbit && orbit.pauseAnimations) still.matches ? orbit.pauseAnimations() : orbit.unpauseAnimations(); };
  setMotion();
  if (still.addEventListener) still.addEventListener("change", setMotion);
}
