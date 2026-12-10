import type { MantineColorsTuple } from "@mantine/core"
import { createTheme } from "@mantine/core"

const gold: MantineColorsTuple = [
    "#fff8e1",
    "#ffefcc",
    "#ffdd9b",
    "#ffca64",
    "#ffba38",
    "#e9a630",
    "#d18f1a",
    "#b27612",
    "#8f5d0c",
    "#6b4407",
]

// blue-black instead of Mantine's flat grays
const dark: MantineColorsTuple = [
    "#c9ccd6",
    "#a9adbb",
    "#7d8296",
    "#5a5f73",
    "#3a3e4e",
    "#2b2e3b",
    "#1f2230",
    "#171a25",
    "#12141d",
    "#0c0e15",
]

export const theme = createTheme({
    cursorType: "pointer",
    primaryColor: "gold",
    primaryShade: { light: 7, dark: 7 },
    colors: { gold, dark },
    defaultRadius: "sm",
})
