import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const backend = "http://localhost:8760"

// paths served by the spring boot backend during development
const proxiedPaths = [
    "/raids",
    "/raidTextChannels",
    "/raidTypes",
    "/session",
    "/system",
    "/userCharacters",
    "/users",
    "/oauth2",
    "/login",
    "/logout",
]

export default defineConfig({
    // react 16.13 has no automatic jsx runtime (react/jsx-runtime), keep the classic one
    plugins: [react({ jsxRuntime: "classic" })],
    server: {
        // matches server.base-url in the server's application.yml
        port: 3000,
        strictPort: true,
        proxy: Object.fromEntries(proxiedPaths.map(path => [path, { target: backend }])),
    },
    css: {
        lightningcss: {
            // blueprint 3 css contains invalid selectors (e.g. "::after.bp3-active"), drop them instead of failing
            errorRecovery: true,
        },
    },
    build: {
        // output directory copied into the server jar by client/pom.xml
        outDir: "build",
    },
})
