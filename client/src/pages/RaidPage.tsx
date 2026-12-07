import { ActionIcon, Anchor, Box, Card, Group, Switch, Text, Title, Tooltip } from "@mantine/core"
import { IconEdit, IconTrash } from "@tabler/icons-react"
import { useQueryClient } from "@tanstack/react-query"
import dayjs from "dayjs"
import _ from "lodash"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import type { RaidSubscription, UserCharacter } from "../api"
import { RaidSubscriptionResponse, UserRole } from "../api"
import { client } from "../api/client"
import {
    queryKeys,
    useAllUserCharacters,
    useDeleteRaid,
    useRaid,
    useRaidSubscriptions,
    useSaveRaidSubscription,
} from "../api/queries"
import { ConfirmModal } from "../components/ConfirmModal"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import { RaidNotificationButton } from "../components/raids/RaidNotificationButton"
import { RaidParticipantsCopyButton } from "../components/raids/RaidParticipantsCopyButton"
import type { SubscriptionModel } from "../components/subscriptions/SubscriptionList"
import { SubscriptionList } from "../components/subscriptions/SubscriptionList"
import { SubscriptionSelection } from "../components/subscriptions/SubscriptionSelection"
import { UserPicker } from "../components/UserPicker"
import { useSession } from "../hooks/useSession"
import { notifyInfo, notifySuccess } from "../notifications"
import { Routes } from "../Routes"

export const RaidPage = (props: { raidId: number }) => {
    const session = useSession()
    const navigate = useNavigate()

    const queryClient = useQueryClient()

    const [showIndexes, setShowIndexes] = useState(false)
    const [deleteAlertOpen, setDeleteAlertOpen] = useState(false)
    const [impersonatedUserId, setImpersonatedUserId] = useState(session.user.id)

    const raidQuery = useRaid(props.raidId)
    const subscriptionsQuery = useRaidSubscriptions(props.raidId)
    const userCharactersQuery = useAllUserCharacters()
    const deleteRaidMutation = useDeleteRaid()
    const saveSubscriptionMutation = useSaveRaidSubscription()

    const raid = raidQuery.data
    const subscriptions = subscriptionsQuery.data ?? []
    const userCharacters = userCharactersQuery.data ?? []
    const subscription = subscriptions.find(s => s.user.id === impersonatedUserId)

    const participants = subscriptions.filter(sub => sub.response === "PRESENT")
    const impersonatedUserCharacters = userCharacters.filter(c => c.user.id === impersonatedUserId)
    const subscriptionModels: SubscriptionModel[] = _.sortBy(subscriptions, s => s.date).map((s, i) => ({
        ...s,
        mainCharacterName: userCharacters.find(c => c.main && c.user.id === s.user.id)?.name,
        index: i,
    }))

    const editRaid = (raidId: number) => navigate(Routes.raid.edit.create({ raidId: String(raidId) }))
    const deleteRaid = (raidId: number) =>
        deleteRaidMutation.mutate(raidId, { onSuccess: () => navigate(Routes.raid.list.create({})) })
    const saveSubscription = (character: UserCharacter | undefined, response: RaidSubscriptionResponse | undefined) =>
        saveSubscriptionMutation.mutate(
            {
                raidId: props.raidId,
                req: {
                    response: response ?? RaidSubscriptionResponse.PRESENT,
                    userId: impersonatedUserId,
                    characterId: character?.id,
                },
            },
            { onSuccess: () => notifySuccess("Réponse enregistrée") }
        )

    // refresh the subscriptions when someone else subscribes, from the website or from discord
    useEffect(() => {
        const wsClient = client.newWsClient()
        wsClient.onConnect = () => {
            wsClient.subscribe(`/topic/raid/${props.raidId}/subscriptions`, msg => {
                const sub = JSON.parse(msg.body) as RaidSubscription
                queryClient.invalidateQueries({ queryKey: queryKeys.raidSubscriptions(props.raidId) }).then(() => {
                    if (sub.user.id !== impersonatedUserId) {
                        notifyInfo(`${sub.user.name} s'est enregistré`)
                    }
                })
            })
        }
        wsClient.activate()

        return () => {
            wsClient.deactivate()
        }
    }, [props.raidId, impersonatedUserId, queryClient])

    if (!raid || subscriptionsQuery.isPending || userCharactersQuery.isPending) return <Loader />
    return (
        <>
            <Group justify="space-between" align="flex-start">
                <PageTitle subtitle={dayjs(raid.date).format("dddd DD MMMM YYYY · HH:mm")}>
                    {`${raid.name} ${raid.raidSize ?? ""}`}
                </PageTitle>
                <Group gap="xs">
                    <RaidParticipantsCopyButton subscriptions={participants} />
                    {session.hasRole(UserRole.ADMIN) && (
                        <>
                            <RaidNotificationButton raidId={raid.id} />
                            <Tooltip label="Modifier">
                                <ActionIcon
                                    variant="default"
                                    size="lg"
                                    aria-label="Modifier"
                                    onClick={() => editRaid(raid.id)}
                                >
                                    <IconEdit size={18} />
                                </ActionIcon>
                            </Tooltip>
                            <Tooltip label="Effacer">
                                <ActionIcon
                                    variant="filled"
                                    color="red"
                                    size="lg"
                                    aria-label="Effacer"
                                    onClick={() => setDeleteAlertOpen(true)}
                                >
                                    <IconTrash size={18} />
                                </ActionIcon>
                            </Tooltip>
                            <ConfirmModal
                                opened={deleteAlertOpen}
                                confirmLabel="Effacer"
                                onCancel={() => setDeleteAlertOpen(false)}
                                onConfirm={() => deleteRaid(raid.id)}
                                loading={deleteRaidMutation.isPending}
                            >
                                Effacer le raid ?
                            </ConfirmModal>
                        </>
                    )}
                </Group>
            </Group>

            <Card mb="md" p="lg">
                {raid.comment && (
                    <Text mb="md" c="dimmed">
                        {raid.comment}
                    </Text>
                )}

                <SubscriptionList subscriptions={subscriptionModels} showIndexes={showIndexes} />
                <Switch
                    checked={showIndexes}
                    label="Ordre d'inscription"
                    onChange={() => setShowIndexes(!showIndexes)}
                />
            </Card>

            <Card mb="md" p="lg">
                <Title order={4} mb="md">
                    Ma réponse
                </Title>
                {impersonatedUserCharacters.length === 0 ? (
                    <Text>
                        Pour participer à ce raid, crée un personnage sur ta{" "}
                        <Anchor component={Link} to={Routes.profile.create({})}>
                            page de profil
                        </Anchor>
                        .
                    </Text>
                ) : (
                    <>
                        {session.hasRole(UserRole.ADMIN) && (
                            <Box mb="md" maw={300}>
                                <UserPicker
                                    label="Se faire passer pour"
                                    userId={impersonatedUserId}
                                    onChange={id => setImpersonatedUserId(id)}
                                />
                            </Box>
                        )}
                        <SubscriptionSelection
                            // the selection is initialized from the subscription: reset it when impersonating someone else
                            key={impersonatedUserId}
                            subscription={subscription}
                            characters={impersonatedUserCharacters}
                            saving={saveSubscriptionMutation.isPending}
                            onSave={saveSubscription}
                        />
                    </>
                )}
            </Card>
        </>
    )
}
