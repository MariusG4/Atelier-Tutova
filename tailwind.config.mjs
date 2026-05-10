/** @type {import('tailwindcss').Config} */
export default {
    content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
    theme: {
        extend: {
            colors: {
                bg: "#f2f2f2",
                dark: "#111111",
                gray: {
                    400: "#b6b5b5",
                    500: "#838282",
                    800: "#1e1e1e",
                },
                echo: {
                    1: "#c9a876",
                    2: "#d4b896",
                    3: "#dcc4a8",
                    4: "#e3d0b8",
                },
            },
            fontFamily: {
                sans: ["Satoshi", "system-ui", "sans-serif"],
                clash: ["Clash Display", "sans-serif"],
                gambetta: ["Gambetta", "serif"],
            },
            letterSpacing: {
                clash: "-0.05em",
            },
            lineHeight: {
                clash: "0.9",
            },
            transitionTimingFunction: {
                custom: "cubic-bezier(0.77, 0, 0.175, 1)",
            },
            maxWidth: {
                "screen-xl": "1440px",
            },
            animation: {
                float1: "float1 7s ease-in-out infinite",
                float2: "float2 6.5s ease-in-out infinite reverse",
                float3: "float3 8s ease-in-out infinite",
                float4: "float4 7.5s ease-in-out infinite alternate",
                float5: "float5 6s ease-in-out infinite",
                "fade-up": "fadeUp 0.8s var(--ease-custom) both",
                "fade-in": "fadeIn 0.6s ease-out both",
            },
            keyframes: {
                float1: {
                    "0%, 100%": {
                        transform: "translate(0, 0) rotate(0deg)",
                    },
                    "50%": {
                        transform: "translate(-10px, 15px) rotate(1deg)",
                    },
                },
                float2: {
                    "0%, 100%": {
                        transform: "translate(0, 0) rotate(0deg)",
                    },
                    "50%": {
                        transform: "translate(15px, -10px) rotate(-1deg)",
                    },
                },
                float3: {
                    "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                    "50%": { transform: "translate(-8px, -15px) scale(1.02)" },
                },
                float4: {
                    "0%, 100%": {
                        transform: "translate(0, 0) rotate(0deg)",
                    },
                    "50%": {
                        transform: "translate(10px, 10px) rotate(1.5deg)",
                    },
                },
                float5: {
                    "0%, 100%": { transform: "translate(0, 0) scale(1)" },
                    "50%": { transform: "translate(-12px, 8px) scale(0.98)" },
                },
                fadeUp: {
                    "0%": { opacity: "0", transform: "translateY(24px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
            },
        },
    },
    plugins: [],
};
