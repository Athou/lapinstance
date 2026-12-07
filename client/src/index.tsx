import "@mantine/core/styles.css"
import "@mantine/dates/styles.css"
import "@mantine/notifications/styles.css"
import "@mantine/schedule/styles.css"
import "@fontsource/cinzel/600.css"
import "@fontsource/cinzel/700.css"
import "./styles.css"
import { MantineProvider } from "@mantine/core"
import { DatesProvider } from "@mantine/dates"
import { Notifications } from "@mantine/notifications"
import { QueryClientProvider } from "@tanstack/react-query"
import dayjs from "dayjs"
import "dayjs/locale/fr"
import { Suspense } from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import { queryClient } from "./api/queries"
import { Loader } from "./components/Loader"
import { theme } from "./theme"

dayjs.locale("fr")

const root = document.getElementById("root")
if (!root) throw new Error("root element not found")

createRoot(root).render(
    <MantineProvider defaultColorScheme="dark" theme={theme}>
        <DatesProvider settings={{ locale: "fr" }}>
            <Notifications />
            <QueryClientProvider client={queryClient}>
                <Suspense fallback={<Loader />}>
                    <App />
                </Suspense>
            </QueryClientProvider>
        </DatesProvider>
    </MantineProvider>
)
