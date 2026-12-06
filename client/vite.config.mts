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
    plugins: [react()],
    server: {
        // matches server.base-url in the server's application.yml
        port: 3000,
        strictPort: true,
        proxy: Object.fromEntries(proxiedPaths.map(path => [path, { target: backend, changeOrigin: true }])),
    },
    build: {
        // output directory copied into the server jar by client/pom.xml
        outDir: "build",
    },
})
