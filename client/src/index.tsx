import "@mantine/core/styles.css"
import "@mantine/dates/styles.css"
import "@mantine/notifications/styles.css"
import "@mantine/schedule/styles.css"
import { MantineProvider } from "@mantine/core"
import { DatesProvider } from "@mantine/dates"
import { Notifications } from "@mantine/notifications"
import dayjs from "dayjs"
import "dayjs/locale/fr"
import { Suspense } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import { Loader } from "./components/Loader"

dayjs.locale("fr")

const root = document.getElementById("root")
if (!root) throw new Error("root element not found")

createRoot(root).render(
    <MantineProvider defaultColorScheme="dark" theme={{ cursorType: "pointer" }}>
        <DatesProvider settings={{ locale: "fr" }}>
            <Notifications />
            <Suspense fallback={<Loader />}>
                <App />
            </Suspense>
        </DatesProvider>
    </MantineProvider>
)
