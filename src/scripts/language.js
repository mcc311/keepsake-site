// The text pages have both languages: show the last choice, or else the language of the home page they came from or of the browser
{
  const root = document.documentElement
  let saved
  try { saved = localStorage.getItem("lang") } catch {}
  root.lang = saved || (/^zh/i.test(navigator.language) || document.referrer === location.origin + "/zh-Hant/" ? "zh-Hant" : "en")
  addEventListener("click", event => {
    if (!event.target.closest(".language")) return
    root.lang = root.lang === "en" ? "zh-Hant" : "en"
    try { localStorage.setItem("lang", root.lang) } catch {}
    dispatchEvent(new Event("resize"))   // the moving parts measure their words again
  })
}
