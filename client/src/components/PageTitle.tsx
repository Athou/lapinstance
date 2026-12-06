import { Title } from "@mantine/core"
import type { ReactNode } from "react"

export const PageTitle = (props: { children: ReactNode }) => (
    <Title order={2} mb="md">
        {props.children}
    </Title>
)
