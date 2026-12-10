import { Text, Title } from "@mantine/core"
import type { ReactNode } from "react"

export const PageTitle = (props: { children: ReactNode; subtitle?: ReactNode }) => (
    <div style={{ marginBottom: "var(--mantine-spacing-lg)" }}>
        <Title order={2}>{props.children}</Title>
        {props.subtitle && (
            <Text c="dimmed" mt={4} tt="capitalize">
                {props.subtitle}
            </Text>
        )}
    </div>
)
