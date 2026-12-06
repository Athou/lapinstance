import { ActionIcon, Anchor, Box, Card, Group, Switch, Text, Tooltip } from "@mantine/core"
import { IconEdit, IconTrash } from "@tabler/icons-react"
import dayjs from "dayjs"
import _ from "lodash"
import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import type { Raid, RaidSubscription, UserCharacter } from "../api"
import { RaidSubscriptionResponse, UserRole } from "../api"
import { client } from "../api/client"
import { raidTypeLabels } from "../api/utils"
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

    const [raid, setRaid] = useState<Raid>()
    const [subscriptions, setSubscriptions] = useState<RaidSubscription[]>([])
    const [userCharacters, setUserCharacters] = useState<UserCharacter[]>([])
    const [subscription, setSubscription] = useState<RaidSubscription>()
    const [showIndexes, setShowIndexes] = useState(false)
    const [deleteAlertOpen, setDeleteAlertOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [impersonatedUserId, setImpersonatedUserId] = useState(session.user.id)

    const participants = subscriptions.filter(sub => sub.response === "PRESENT")
    const impersonatedUserCharacters = userCharacters.filter(c => c.user.id === impersonatedUserId)
    const subscriptionModels: SubscriptionModel[] = _.sortBy(subscriptions, s => s.date).map((s, i) => ({
        ...s,
        mainCharacterName: userCharacters.find(c => c.main && c.user.id === s.user.id)?.name,
        index: i,
    }))

    const editRaid = (raidId: number) => navigate(Routes.raid.edit.create({ raidId: String(raidId) }))
    const deleteRaid = (raidId: number) =>
        client.raids.deleteRaid(raidId).then(() => navigate(Routes.raid.list.create({})))
    const saveSubscription = (character: UserCharacter | undefined, response: RaidSubscriptionResponse | undefined) => {
        if (raid) {
            client.raids
                .saveRaidSubscription(props.raidId, {
                    response: response ?? RaidSubscriptionResponse.PRESENT,
                    userId: impersonatedUserId,
                    characterId: character?.id,
                })
                .then(resp => {
                    setSubscriptions(subs => {
                        const subsWithRemovedUserSubs = subs.filter(s => s.user.id !== impersonatedUserId)
                        return [...subsWithRemovedUserSubs, resp.data]
                    })
                    notifySuccess("Réponse enregistrée")
                })
        }
    }

    useEffect(() => {
        setLoading(true)
        Promise.all([
            client.raids.getRaid(props.raidId),
            client.raids.findRaidSubscriptions(props.raidId),
            client.userCharacters.findAllUserCharacters(),
        ])
            .then(([raidResp, subscriptionsResp, userCharactersResp]) => {
                setRaid(raidResp.data)
                setSubscriptions(subscriptionsResp.data)
                setUserCharacters(userCharactersResp.data)

                const userSubscription = subscriptionsResp.data.find(s => s.user.id === impersonatedUserId)
                setSubscription(userSubscription)
            })
            .finally(() => setLoading(false))

        const wsClient = client.newWsClient()
        wsClient.onConnect = () => {
            wsClient.subscribe(`/topic/raid/${props.raidId}/subscriptions`, msg => {
                const sub = JSON.parse(msg.body) as RaidSubscription
                client.raids.findRaidSubscriptions(props.raidId).then(resp => {
                    setSubscriptions(resp.data)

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
    }, [props.raidId, impersonatedUserId])

    if (loading || !raid) return <Loader />
    return (
        <>
            <Group justify="space-between" align="flex-start">
                <PageTitle>
                    <div>{`${raidTypeLabels[raid.raidType]} ${raid.raidSize ?? ""}`}</div>
                    <div>{dayjs(raid.date).format("dddd DD MMMM YYYY HH:mm")}</div>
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
                            >
                                Effacer le raid ?
                            </ConfirmModal>
                        </>
                    )}
                </Group>
            </Group>

            <Card withBorder mb="md">
                {raid.comment && <Text mb="md">{raid.comment}</Text>}

                <SubscriptionList subscriptions={subscriptionModels} showIndexes={showIndexes} />
                <Switch
                    checked={showIndexes}
                    label="Ordre d'inscription"
                    onChange={() => setShowIndexes(!showIndexes)}
                />
            </Card>

            <Card withBorder mb="md">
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
                            subscription={subscription}
                            characters={impersonatedUserCharacters}
                            onSave={saveSubscription}
                        />
                    </>
                )}
            </Card>
        </>
    )
}
