import { Anchor, Badge, Box, SimpleGrid, Text, Title, Tooltip } from "@mantine/core"
import dayjs from "dayjs"
import _ from "lodash"
import { useNavigate } from "react-router"
import type { RaidSubscription } from "../../api"
import { CharacterRole, characterRoleLabels, characterSpecLabels, specToRoleMapping } from "../../api/utils"
import { useSession } from "../../hooks/useSession"
import { Routes } from "../../Routes"
import { SpecIcon } from "../spec-icons/SpecIcon"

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
            <Title order={5} mb="xs">{`${props.title} (${sortedSubscriptions.length})`}</Title>
            {sortedSubscriptions.map(sub => (
                <div key={sub.id}>
                    {sub.character && (
                        <Tooltip label={characterSpecLabels[sub.character.spec]}>
                            <span>
                                <SpecIcon spec={sub.character.spec} />
                            </span>
                        </Tooltip>
                    )}
                    {sub.character?.offSpec && (
                        <Tooltip label={`Off-spec : ${characterSpecLabels[sub.character.offSpec]}`}>
                            <span style={{ opacity: 0.6, marginLeft: 2 }}>
                                <SpecIcon spec={sub.character.offSpec} size={12} />
                            </span>
                        </Tooltip>
                    )}
                    {props.showIndexes && <RaidSubscriptionOrder index={sub.index} date={sub.date} />}
                    <Anchor
                        component="button"
                        type="button"
                        ml={4}
                        underline="hover"
                        c={session.user.id === sub.user.id ? "yellow" : "inherit"}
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
            ))}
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
            <Title order={4} mb="sm">
                Inscrits ({presents.length})
            </Title>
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
