import { articles, home, site } from "../site.js"

// Every page; the home page with its other language
const others = Object.entries({ ...home, "x-default": home.en }).map(([code, path]) => `<xhtml:link rel="alternate" hreflang="${code}" href="${site}${path}"/>`).join("")
const urls = [...Object.values(home).map(path => `<url><loc>${site}${path}</loc>${others}</url>`), ...articles.map(path => `<url><loc>${site}${path}</loc></url>`)]
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`)
