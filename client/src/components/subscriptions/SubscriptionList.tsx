import { Anchor, Badge, Box, Group, SimpleGrid, Text, Title, Tooltip } from "@mantine/core"
import dayjs from "dayjs"
import _ from "lodash"
import { useNavigate } from "react-router"
import type { RaidSubscription } from "../../api"
import { CharacterRole, characterRoleLabels, specColor, specToRoleMapping } from "../../api/utils"
import { useSession } from "../../hooks/useSession"
import { Routes } from "../../Routes"
import { CharacterSpecIcons } from "../spec-icons/CharacterSpecIcons"

export type SubscriptionModel = RaidSubscription & {
    mainCharacterName?: string
    index: number
}

const RaidSubscriptionOrder = (props: { index: number; date: number }) => (
    <Tooltip label={dayjs(props.date).format("DD/MM/YYYY HH:mm")}>
        <Badge variant="light" color="gray" radius="xl" mx={6}>
            {props.index + 1}
        </Badge>
    </Tooltip>
)

const RaidSubscriptionList = (props: { title: string; subscriptions: SubscriptionModel[]; showIndexes: boolean }) => {
    const session = useSession()
    const navigate = useNavigate()

    const sortedSubscriptions = _.sortBy(
        props.subscriptions,
        s => s.character?.spec,
        s => s.character?.name,
        s => s.mainCharacterName,
        s => s.user.name
    )

    return (
        <Box mb="xl">
            <Group gap="xs" mb="xs" pb={4} style={{ borderBottom: "1px solid var(--mantine-color-default-border)" }}>
                <Title order={5}>{props.title}</Title>
                <Badge variant="light" size="sm" radius="sm">
                    {sortedSubscriptions.length}
                </Badge>
            </Group>
            {sortedSubscriptions.map(sub => {
                const isMe = session.user.id === sub.user.id
                return (
                    <div key={sub.id} style={{ padding: "2px 0" }}>
                        {sub.character && <CharacterSpecIcons character={sub.character} />}
                        {props.showIndexes && <RaidSubscriptionOrder index={sub.index} date={sub.date} />}
                        <Anchor
                            component="button"
                            type="button"
                            ml={4}
                            underline="hover"
                            fw={isMe ? 700 : 500}
                            td={isMe ? "underline" : undefined}
                            style={{ color: sub.character ? specColor(sub.character.spec) : undefined }}
                            onClick={() => navigate(Routes.user.show.create({ userId: String(sub.user.id) }))}
                        >
                            {sub.character?.name ?? sub.mainCharacterName ?? sub.user.name}
                        </Anchor>
                        {sub.character && !sub.character.main && sub.mainCharacterName && (
                            <Text span c="dimmed" ml={4} fz="80%">
                                {sub.mainCharacterName}
                            </Text>
                        )}
                    </div>
                )
            })}
        </Box>
    )
}

export const SubscriptionList = (props: { subscriptions: SubscriptionModel[]; showIndexes: boolean }) => {
    const presents = props.subscriptions.filter(sub => sub.response === "PRESENT")
    const absents = props.subscriptions.filter(sub => sub.response === "ABSENT")
    const lates = props.subscriptions.filter(sub => sub.response === "LATE")
    const benches = props.subscriptions.filter(sub => sub.response === "BENCH")

    const roleList = (role: CharacterRole) => {
        const subs = presents.filter(sub => sub.character && specToRoleMapping[sub.character.spec] === role)
        const title = characterRoleLabels[role]
        return <RaidSubscriptionList title={title} subscriptions={subs} showIndexes={props.showIndexes} />
    }

    return (
        <>
            <Group gap="xs" mb="md">
                <Title order={4}>Inscrits</Title>
                <Badge size="lg" radius="sm">
                    {presents.length}
                </Badge>
            </Group>
            <SimpleGrid cols={{ base: 2, md: 4 }}>
                {roleList(CharacterRole.TANK)}
                {roleList(CharacterRole.MELEE)}
                {roleList(CharacterRole.RANGED)}
                {roleList(CharacterRole.HEAL)}
            </SimpleGrid>
            <SimpleGrid cols={{ base: 2, md: 4 }}>
                <RaidSubscriptionList title="En retard" subscriptions={lates} showIndexes={props.showIndexes} />
                <RaidSubscriptionList title="Bench" subscriptions={benches} showIndexes={props.showIndexes} />
                <RaidSubscriptionList title="Absents" subscriptions={absents} showIndexes={props.showIndexes} />
            </SimpleGrid>
        </>
    )
}
