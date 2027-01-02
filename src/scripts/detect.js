// The English page sends visitors who read Chinese to the Chinese one, unless they chose English before
{
  let saved
  try { saved = localStorage.getItem("lang") } catch {}
  if ((saved || navigator.language).toLowerCase().startsWith("zh")) location.replace("/zh-Hant/" + location.search + location.hash)
}
