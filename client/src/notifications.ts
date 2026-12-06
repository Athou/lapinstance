import { notifications } from "@mantine/notifications"

export const notifySuccess = (message: string) => notifications.show({ message, color: "green" })
export const notifyError = (message: string) => notifications.show({ message, color: "red" })
export const notifyInfo = (message: string) => notifications.show({ message, color: "blue" })
