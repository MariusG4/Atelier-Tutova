import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    site: "https://ateliertutova.ro",
    integrations: [
        tailwind({
            applyBaseStyles: false,
        }),
        sitemap(),
    ],
    prefetch: {
        prefetchAll: true,
        defaultStrategy: "viewport",
    },
    build: {
        inlineStylesheets: "auto",
    },
    compressHTML: true,
});
