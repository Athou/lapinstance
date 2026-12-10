import { Card, Group, Text, Title } from "@mantine/core"
import dayjs from "dayjs"
import type { Raid, RaidSubscription } from "../../api"
import { RaidSubscriptionResponse } from "../../api"
import { raidSubscriptionResponseLabels } from "../../api/utils"
import { ResponseIcon } from "../response-icons/ResponseIcon"
import { SpecIcon } from "../spec-icons/SpecIcon"

const responseColors = {
    [RaidSubscriptionResponse.PRESENT]: "green.5",
    [RaidSubscriptionResponse.LATE]: "yellow.5",
    [RaidSubscriptionResponse.BENCH]: "dark.1",
    [RaidSubscriptionResponse.ABSENT]: "red.5",
}

const UserResponse = (props: { subscription?: RaidSubscription }) => {
    if (!props.subscription) {
        return (
            <Text size="xs" c="dimmed" fs="italic">
                Pas encore répondu
            </Text>
        )
    }

    const { response, character } = props.subscription
    return (
        <Group gap={6} wrap="nowrap">
            {character ? <SpecIcon spec={character.spec} size={16} /> : <ResponseIcon response={response} size={16} />}
            <Text size="xs" fw={500} c={responseColors[response]}>
                {character && <>{character.name} · </>}
                {raidSubscriptionResponseLabels[response]}
            </Text>
        </Group>
    )
}

export const RaidCard = (props: {
    raid: Raid
    userSubscription?: RaidSubscription
    onClick: (raidId: number) => void
}) => {
    const date = dayjs(props.raid.date)
    return (
        <Card withBorder mb="sm" p="sm" className="lap-raid-card" onClick={() => props.onClick(props.raid.id)}>
            <Group gap="sm" wrap="nowrap" align="flex-start">
                <div className="lap-date-tile">
                    <div className="lap-date-tile-month">{date.format("MMM")}</div>
                    <div className="lap-date-tile-day">{date.format("D")}</div>
                </div>
                <div style={{ minWidth: 0 }}>
                    <Title order={5}>{`${props.raid.name} ${props.raid.raidSize ?? ""}`}</Title>
                    <Text size="xs" c="dimmed" tt="capitalize" mb={6}>
                        {date.format("dddd HH:mm")}
                    </Text>
                    <UserResponse subscription={props.userSubscription} />
                </div>
            </Group>
            {props.raid.comment && (
                <Text mt="xs" size="sm" c="dimmed">
                    {props.raid.comment}
                </Text>
            )}
        </Card>
    )
}
