const still = matchMedia("(prefers-reduced-motion: reduce)").matches

// Pages play their animation when they come into view
const seen = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("here", entry.isIntersecting)), { threshold: .5 })
for (const page of document.querySelectorAll(".page")) seen.observe(page)

// The questions change by themselves until someone answers one
const quiz = document.querySelector(".quiz"), pairs = [...quiz.querySelectorAll(".pair")]
let question = 0
function ask() { pairs[question].classList.remove("on"); question = (question + 1) % pairs.length; pairs[question].classList.add("on") }
const asking = still ? 0 : setInterval(() => { if (quiz.closest(".here")) ask() }, 2800)
quiz.querySelectorAll("button").forEach(button => button.addEventListener("click", () => { clearInterval(asking); ask() }))

// On phones the features are cards side by side, with a dot for each
const cards = document.querySelector(".tiles"), dots = [...document.querySelectorAll(".dots i")]
cards.addEventListener("scroll", () => { const now = Math.round(cards.scrollLeft / (cards.scrollWidth - cards.clientWidth) * (dots.length - 1)); dots.forEach((dot, index) => dot.classList.toggle("on", index === now)) }, { passive: true })

// Sign-up. The check for robots comes from Cloudflare and is only loaded when someone gets this far.
const form = document.getElementById("form"), status = form.querySelector(".status"), robots = form.querySelector(".check")
const say = (zh, en) => { status.textContent = document.documentElement.lang === "en" ? en : zh }
let widget
new IntersectionObserver((entries, observer) => {
  if (!entries.some(entry => entry.isIntersecting)) return
  observer.disconnect()
  window.checkReady = () => { widget = turnstile.render(robots, { sitekey: "0x4AAAAAAF8jnw7gTn-JpxrR", theme: "light", size: "flexible" }) }
  const script = document.createElement("script")
  script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=checkReady"
  document.head.append(script)
}).observe(form)
form.addEventListener("submit", async event => {
  event.preventDefault()
  const data = new FormData(form), button = form.querySelector("button"), token = data.get("cf-turnstile-response")
  if (!token) return say("請先完成上面的驗證。", "Please complete the check above first.")
  button.disabled = true
  say("送出中…", "Sending…")
  try {
    const answer = await (await fetch("https://join.mcc311.me/", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: data.get("email"), name: data.get("name"), token }),
    })).json()
    if (answer.ok) { form.hidden = true; document.querySelector(".done").hidden = false; return }
    if (answer.error === "email") say("Email 格式不對。", "That email doesn’t look right.")
    else if (answer.error === "captcha") say("驗證沒過，請再試一次。", "The check failed. Please try again.")
    else say("出了點問題，請稍後再試。", "Something went wrong. Please try again later.")
  } catch { say("連不上，請稍後再試。", "Couldn’t connect. Please try again later.") }
  window.turnstile?.reset(widget)
  button.disabled = false
})
