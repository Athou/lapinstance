import { ActionIcon, Button, Checkbox, Group, Loader, Modal, SimpleGrid, Stack, Tooltip } from "@mantine/core"
import { IconBell } from "@tabler/icons-react"
import _ from "lodash"
import { useState } from "react"
import { useNotifyMissingRaidSubscriptions, useRaidMissingSubscriptions } from "../../api/queries"

/** content of the modal, only mounted while the modal is open so that the list is fetched each time it opens */
const RaidNotificationForm = (props: { raidId: number; onClose: () => void }) => {
    // every user is selected by default, keep track of the ones unchecked
    const [unselectedUserIds, setUnselectedUserIds] = useState<Set<number>>(new Set())

    const missingSubscriptions = useRaidMissingSubscriptions(props.raidId)
    const notifyMissing = useNotifyMissingRaidSubscriptions()

    const users = missingSubscriptions.data ?? []
    const usersChunks = _.chunk(users, 10)

    const checkboxClicked = (userId: number) => {
        setUnselectedUserIds(ids => {
            const newIds = new Set(ids)
            if (!newIds.delete(userId)) newIds.add(userId)
            return newIds
        })
    }

    const sendNotifications = () => {
        notifyMissing.mutate(
            { raidId: props.raidId, userIds: users.filter(u => !unselectedUserIds.has(u.id)).map(u => u.id) },
            { onSuccess: props.onClose }
        )
    }

    return (
        <>
            {missingSubscriptions.isPending ? (
                <Loader />
            ) : (
                <SimpleGrid cols={{ base: 1, sm: Math.max(usersChunks.length, 1) }}>
                    {usersChunks.map(chunk => (
                        <Stack gap="xs" key={chunk[0].id}>
                            {chunk.map(u => (
                                <Checkbox
                                    key={u.id}
                                    label={u.name}
                                    checked={!unselectedUserIds.has(u.id)}
                                    onChange={() => checkboxClicked(u.id)}
                                />
                            ))}
                        </Stack>
                    ))}
                </SimpleGrid>
            )}
            <Group justify="flex-end" mt="md">
                <Button variant="default" onClick={props.onClose} disabled={notifyMissing.isPending}>
                    Fermer
                </Button>
                <Button
                    onClick={sendNotifications}
                    loading={notifyMissing.isPending}
                    disabled={missingSubscriptions.isPending}
                >
                    Envoyer
                </Button>
            </Group>
        </>
    )
}

export const RaidNotificationButton = (props: { raidId: number }) => {
    const [open, setOpen] = useState(false)

    return (
        <>
            <Tooltip label="Envoyer des rappels d'inscription">
                <ActionIcon
                    variant="default"
                    size="lg"
                    aria-label="Envoyer des rappels d'inscription"
                    onClick={() => setOpen(true)}
                >
                    <IconBell size={18} />
                </ActionIcon>
            </Tooltip>
            <Modal opened={open} onClose={() => setOpen(false)} title="Envoyer des rappels d'inscription" size="auto">
                <RaidNotificationForm raidId={props.raidId} onClose={() => setOpen(false)} />
            </Modal>
        </>
    )
}
