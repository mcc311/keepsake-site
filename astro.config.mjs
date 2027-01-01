import { defineConfig } from "astro/config"
import { satteri } from "@astrojs/markdown-satteri"

// "preserve" keeps the addresses: privacy.html stays privacy.html
export default defineConfig({ site: "https://keepsake.mcc311.me", build: { format: "preserve" }, compressHTML: true, markdown: { processor: satteri({ features: { gfm: false } }) } })
