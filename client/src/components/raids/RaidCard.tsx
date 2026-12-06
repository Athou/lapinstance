import { Card, Group, Text, Title } from "@mantine/core"
import dayjs from "dayjs"
import type { ReactNode } from "react"
import type { Raid, RaidSubscription } from "../../api"
import { raidTypeLabels } from "../../api/utils"
import { ResponseIcon } from "../response-icons/ResponseIcon"
import { SpecIcon } from "../spec-icons/SpecIcon"

export const RaidCard = (props: {
    raid: Raid
    userSubscription?: RaidSubscription
    onClick: (raidId: number) => void
}) => {
    let icon: ReactNode
    if (props.userSubscription) {
        if (props.userSubscription.character) {
            icon = <SpecIcon spec={props.userSubscription.character.spec} />
        } else {
            icon = <ResponseIcon response={props.userSubscription.response} />
        }
    }

    return (
        <Card withBorder shadow="sm" mb="md" style={{ cursor: "pointer" }} onClick={() => props.onClick(props.raid.id)}>
            <Group justify="space-between" wrap="nowrap">
                <Title order={5}>{`${raidTypeLabels[props.raid.raidType]} ${props.raid.raidSize ?? ""}`}</Title>
                {icon}
            </Group>
            <Text size="sm" c="dimmed">
                {dayjs(props.raid.date).format("dddd DD MMMM YYYY HH:mm")}
            </Text>
            {props.raid.comment && <Text mt="xs">{props.raid.comment}</Text>}
        </Card>
    )
}
