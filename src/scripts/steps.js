import { scenes } from "../shared/stories.js"

// Group, pick, delete. Everything is a function of time, so it also runs backwards.
(() => {
  const section = document.getElementById("steps")
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
  section.classList.add("live"); document.documentElement.classList.add("snap")
  const $ = selector => section.querySelector(selector), all = selector => [...section.querySelectorAll(selector)]
  const stage = $(".stage"), desk = $(".desk"), words = $(".words"), steps = all("li")
  const album = $(".album"), photos = all(".photos i"), badges = all(".badges b"), total = $(".total"), review = $(".review"), page = $(".date small")
  const photo = $(".photo"), track = $(".track"), shots = [...track.children], thumbs = all(".strip i"), strip = $(".strip"), star = $(".star"), mini = $(".mini")
  const ring = $(".ring"), full = $(".full"), go = $(".go"), shade = $(".shade"), alert = $(".alert"), yes = $(".yes"), touch = $(".touch")

  // When things happen, on a scale of 0 to 10
  const gather = .7, stacked = 2.2, opened = 3.3, first = 4.3, second = 5.1, kept = 6.1, pressed = 7.4, agreed = 8.3, back = 9.1
  const starts = [-1, 2.8, 6.95, 99], ends = [2.6, 6.8, 10]

  const clamp = x => Math.min(1, Math.max(0, x)), mix = (a, b, x) => a + (b - a) * x
  const ease = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x) }
  const bump = (t, at) => clamp(1 - Math.abs(t - at) / .22)   // 1 when something is pressed
  const pop = (t, a, b) => { const x = clamp((t - a) / (b - a)) - 1; return 1 + 2.4 * x * x * x + 1.4 * x * x }
  const show = (element, alpha) => { element.style.opacity = alpha; element.style.visibility = alpha > 0 ? "visible" : "hidden" }

  // Where every photo is before and after it joins its group
  const TILE = 132.6, TOP = 206, SMALL = 78.8
  const tile = group => [group % 3 * (TILE + 2), TOP + Math.floor(group / 3) * (TILE + 2)]
  const counts = badges.map((_, group) => photos.filter(p => +p.dataset.group === group).length)
  let place = 0
  const flights = photos.map((element, index) => {
    const group = +element.dataset.group, nth = photos.slice(0, index).filter(p => +p.dataset.group === group).length
    if (group) element.firstChild.style.transform = [`none`, `scale(1.16) translate(4%, 3%)`, `scale(1.1) rotate(4deg)`, `scale(1.3) translate(-7%, 5%)`][nth]
    element.style.zIndex = counts[group] - nth
    const from = [place % 5 * (SMALL + 2), TOP + Math.floor(place / 5) * (SMALL + 2)]; place++
    return { element, from, to: tile(group), delay: group * .06 + nth * .04 }
  })
  badges.forEach((badge, group) => { const [x, y] = tile(group); badge.style.left = x + TILE - 34 + "px"; badge.style.top = y + 6 + "px" })

  let W, H, tall, size
  function measure() {
    W = stage.clientWidth; H = stage.clientHeight
    tall = W <= 760 || W < H * .9; section.classList.toggle("tall", tall)
    const edge = tall ? 24 : Math.max(W * .06, (W - 1240) / 2)
    const zoom = tall ? Math.min((H * .675 - 80) / 898, W * .84 / 426) : Math.min(H * .88 / 898, W * .4 / 426)
    const middle = tall ? W / 2 : Math.min(W * .75, edge + 1240 * .78), sharp = Math.max(1, zoom)
    desk.style.transform = `translate(${middle - 213 * zoom}px,${tall ? H * .325 : (H - 898 * zoom) / 2}px) scale(${zoom / sharp})`
    for (const part of desk.children) part.style.zoom = sharp   // laid out large, never made larger: Safari blurs that
    words.style.fontSize = "100px"
    const widest = Math.max(...steps.map(step => step.querySelector("h3").getBoundingClientRect().width)), room = tall ? W - 48 : middle - 213 * zoom - edge - 40
    size = Math.min(tall ? H * .075 : H * .125, tall ? W * .15 : W * .064, 100 * room / widest)
    words.style.fontSize = size + "px"; words.style.left = edge + "px"
    words.style.transform = `translateY(${tall ? H * .325 / 2 - size * .62 - 44 : H * .5 - size * 2.4}px)`
  }

  function draw(t) {
    steps.forEach((step, index) => {
      const word = step.querySelector("h3"), text = step.querySelector("p"), next = starts[index + 1]
      const arrives = index ? ease(t, starts[index] - .12, starts[index] + .1) : 1
      const leaves = tall ? ease(t, next - .4, next - .12) : ease(t, next - .15, next + .1)   // it makes room, or turns pale
      show(word, arrives * (tall ? 1 - leaves : 1)); word.style.transform = `translateY(${(1 - arrives) * .3 - (tall ? leaves * .3 : 0)}em)`
      word.style.color = tall ? "" : `color-mix(in srgb, var(--ink), #e2c1a4 ${leaves * 100}%)`
      show(text, (index ? ease(t, starts[index], starts[index] + .3) : 1) * (1 - ease(t, next - .35, next - .15)))
    })

    // Every photo flies to its group
    flights.forEach(({ element, from, to, delay }) => {
      const x = ease(t, gather + delay, gather + delay + .75), lift = Math.sin(Math.PI * x)
      element.style.transform = `translate(${mix(from[0], to[0], x)}px,${mix(from[1], to[1], x) - lift * 14}px) scale(${mix(SMALL / TILE, 1, x) * (1 + lift * .06)}) rotate(${lift * (from[0] < 160 ? -5 : 5)}deg)`
    })
    badges.forEach((badge, group) => { const at = gather + .7 + group * .06 + .1; badge.style.transform = `scale(${group || t < back ? pop(t, at, at + .35) : pop(t, back + .35, back + .7)})`; badge.style.visibility = t > at ? "visible" : "hidden" })
    badges[0].textContent = t > back ? "✓ 1" : counts[0]
    flights[0].element.style.visibility = t > opened ? "hidden" : ""
    for (let i = 1; i < 6; i++) flights[i].element.style.visibility = t > opened ? "hidden" : ""
    total.classList.toggle("less", t > back); show(total, ease(t, stacked - .3, stacked))

    // The first group opens over the album, and closes again
    const open = ease(t, opened, opened + .45) * (1 - ease(t, back, back + .45)), at = pop(t, opened, opened + .55)
    const [x, y] = tile(0), wide = t < back ? mix(TILE, 402, clamp(at)) : mix(TILE, 402, open), along = (wide - TILE) / (402 - TILE)
    photo.style.visibility = t > opened ? "visible" : "hidden"
    photo.style.transform = `translate(${mix(x, 0, along)}px,${mix(y, 226, along)}px) scale(${wide / 402})`; photo.style.borderRadius = mix(18, 0, along) + "px"
    show(album, 1 - open); photos[0].parentNode.style.opacity = badges[0].parentNode.style.opacity = 1 - open; if (open) show(total, 1 - open)
    show(review, ease(t, opened + .15, opened + .5) * (1 - ease(t, back - .1, back + .2)))
    const turn = ease(t, first, first + .4) + ease(t, second, second + .4), now = Math.round(turn)
    track.style.transform = `translateX(${-402 * turn}px)`
    if (page.textContent !== now + 1 + " / 6") page.textContent = now + 1 + " / 6"
    thumbs.forEach((thumb, index) => {
      const near = clamp(1 - Math.abs(index - turn)), falls = index === 2 ? 0 : ease(t, agreed + .15 + index * .05, agreed + .6 + index * .05)
      thumb.style.transform = `translateX(${falls ? 0 : 0}px) translateY(${falls * 150}px) rotate(${falls * (index % 2 ? 40 : -40)}deg) scale(${1 + near * .14})`
      thumb.style.opacity = 1 - falls; thumb.style.outlineColor = `rgb(0 0 0 / ${near})`
    })
    strip.style.transform = `translateX(${-34 * turn}px)`

    // Keep this one, then agree to delete the others
    const keep = pop(t, kept, kept + .3)
    full.style.transform = `scale(${t > kept ? keep : 0})`; show(ring, t > kept ? 0 : 1); mini.style.transform = `scale(${t > kept ? keep : 0})`
    section.classList.toggle("kept", t > kept)
    show(go, ease(t, kept, kept + .15)); go.style.transform = `scale(${pop(t, kept, kept + .35) * (1 - .06 * bump(t, pressed))})`
    const asks = ease(t, pressed + .1, pressed + .3) * (1 - ease(t, agreed + .08, agreed + .25))
    show(shade, asks); show(alert, asks); alert.style.transform = `scale(${mix(1.12, 1, ease(t, pressed + .1, pressed + .35))})`
    yes.style.background = `color-mix(in srgb, #ececef, #cfcfd4 ${100 * bump(t, agreed)}%)`

    // A finger: open, swipe, swipe, keep, delete, agree
    const drags = [first, second].map(at => ease(t, at - .05, at + .3))
    const [px, py] = t < opened + .4 ? [66, 280] : t < first + .6 ? [mix(300, 110, drags[0]), 470] : t < second + .55 ? [mix(300, 110, drags[1]), 470] : t < 6.7 ? [47, 821] : t < pressed + .4 ? [330, 821] : [273, 492]
    const press = Math.max(bump(t, opened - .05), bump(t, kept), bump(t, pressed), bump(t, agreed), ...[first, second].map(at => Math.min(ease(t, at - .2, at - .05), 1 - ease(t, at + .25, at + .4))))
    show(touch, press); touch.style.transform = `translate(${px}px,${py}px) scale(${mix(1.5, 1, press)})`
  }

  // It plays by itself from the first step to the last, one at a time (stories.js). Each step starts right where it has something to show.
  const SPEED = 1.5, HOLD = 1.4
  const enter = index => index ? starts[index] + .08 : 0
  const top = () => section.getBoundingClientRect().top
  let now = 0
  // Nothing is shown until the section before it has almost left the screen
  function arrive() { desk.style.opacity = words.style.opacity = 1 - ease(top() / H, .04, .3) }
  function reset() { measure(); arrive(); draw(now) }
  reset()
  addEventListener("scroll", arrive, { passive: true, capture: true }); addEventListener("resize", reset)
  const story = scenes({
    section, stage, headings: steps.map(step => step.querySelector("h3")), time: index => 1000 * ((ends[index] - enter(index)) / SPEED + HOLD),
    play(index, passed) { const t = Math.min(ends[index], enter(index) + passed / 1000 * SPEED); if (t !== now) draw(now = t) },
  })
  addEventListener("keydown", event => {
    if (Math.abs(top()) > H / 2 || event.metaKey || event.ctrlKey || event.altKey || event.target.closest?.("select, input")) return
    if (event.key === "ArrowRight") story.move(1); else if (event.key === "ArrowLeft") story.move(-1)
  })

  // One notch of a mouse wheel is too short to reach the next page by itself, so it gets a push
  const pages = document.body
  let start, turned = 0, quiet
  function turn(from, down) {
    const stops = [...document.querySelectorAll(".page, .stop")].map(stop => stop.getBoundingClientRect().top + pages.scrollTop)
    const next = down ? stops.find(top => top > from + 5) : stops.findLast(top => top < from - 5)
    if (next !== undefined) pages.scrollTo({ top: next, behavior: "smooth" })
  }
  addEventListener("wheel", event => {
    if (event.ctrlKey || event.defaultPrevented) return   // the demo took it for a step
    if (!quiet) { start = pages.scrollTop; turned = 0 }
    turned += event.deltaY; clearTimeout(quiet)
    quiet = setTimeout(() => {
      quiet = 0
      if (Math.abs(turned) < 4 || Math.abs(pages.scrollTop - start) > H / 3) return
      turn(start, turned > 0)
    }, 90)
  }, { passive: true })
  addEventListener("keydown", event => {
    if (event.target !== document.body || event.metaKey || event.ctrlKey || event.altKey) return
    const down = ["PageDown", "ArrowDown"].includes(event.key) || event.key === " " && !event.shiftKey
    if (!down && !["PageUp", "ArrowUp", " "].includes(event.key)) return
    event.preventDefault(); if (event.repeat) return
    if (Math.abs(top()) < H / 2) story.move(down ? 1 : -1); else turn(pages.scrollTop, down)
  })
})()
