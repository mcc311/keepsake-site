import { defineConfig } from "astro/config"
import { satteri } from "@astrojs/markdown-satteri"

// "preserve" keeps the addresses: privacy.html stays privacy.html
// The styles are in the page itself: Safari does not wait for a separate file before the scripts run, and they measure the page
export default defineConfig({ site: "https://keepsake.mcc311.me", build: { format: "preserve", inlineStylesheets: "always" }, compressHTML: true, markdown: { processor: satteri({ features: { gfm: false } }) } })
