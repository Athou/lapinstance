import { Card, Group, Text, Title } from "@mantine/core"
import { IconCalendarEvent } from "@tabler/icons-react"
import dayjs from "dayjs"
import type { ReactNode } from "react"
import type { Raid, RaidSubscription } from "../../api"
import { RaidSubscriptionResponse } from "../../api"
import { ResponseIcon } from "../response-icons/ResponseIcon"
import { SpecIcon } from "../spec-icons/SpecIcon"

const responseColors = {
    [RaidSubscriptionResponse.PRESENT]: "var(--mantine-color-green-6)",
    [RaidSubscriptionResponse.LATE]: "var(--mantine-color-yellow-6)",
    [RaidSubscriptionResponse.BENCH]: "var(--mantine-color-gray-6)",
    [RaidSubscriptionResponse.ABSENT]: "var(--mantine-color-red-6)",
}

export const RaidCard = (props: {
    raid: Raid
    userSubscription?: RaidSubscription
    onClick: (raidId: number) => void
}) => {
    let icon: ReactNode
    if (props.userSubscription) {
        if (props.userSubscription.character) {
            icon = <SpecIcon spec={props.userSubscription.character.spec} size={22} />
        } else {
            icon = <ResponseIcon response={props.userSubscription.response} size={22} />
        }
    }

    const accent = props.userSubscription ? responseColors[props.userSubscription.response] : "transparent"

    return (
        <Card
            shadow="sm"
            mb="md"
            className="lap-card-hover"
            style={{ borderLeft: `4px solid ${accent}` }}
            onClick={() => props.onClick(props.raid.id)}
        >
            <Group justify="space-between" wrap="nowrap" align="flex-start">
                <Title order={5}>{`${props.raid.name} ${props.raid.raidSize ?? ""}`}</Title>
                {icon && <span className="lap-icon-frame">{icon}</span>}
            </Group>
            <Group gap={6} mt={4} wrap="nowrap">
                <IconCalendarEvent size={14} color="var(--mantine-color-dimmed)" />
                <Text size="sm" c="dimmed" tt="capitalize">
                    {dayjs(props.raid.date).format("dddd DD MMMM YYYY · HH:mm")}
                </Text>
            </Group>
            {props.raid.comment && (
                <Text mt="xs" size="sm">
                    {props.raid.comment}
                </Text>
            )}
        </Card>
    )
}
