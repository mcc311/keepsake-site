// Chinese or English: the last choice, or else the language of the browser
{
  const root = document.documentElement
  let saved
  try { saved = localStorage.getItem("lang") } catch {}
  root.lang = saved || (/^zh/i.test(navigator.language) ? "zh-Hant" : "en")
  addEventListener("click", event => {
    if (!event.target.closest(".language")) return
    root.lang = root.lang === "en" ? "zh-Hant" : "en"
    try { localStorage.setItem("lang", root.lang) } catch {}
    dispatchEvent(new Event("resize"))   // the moving parts measure their words again
  })
}
