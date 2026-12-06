import { ActionIcon, Button, Checkbox, Group, Modal, SimpleGrid, Stack, Tooltip } from "@mantine/core"
import { IconBell } from "@tabler/icons-react"
import _ from "lodash"
import { useState } from "react"
import type { User } from "../../api"
import { client } from "../../api/client"

type SelectableUser = User & { selected: boolean }

export const RaidNotificationButton = (props: { raidId: number }) => {
    const [users, setUsers] = useState<SelectableUser[]>([])
    const [open, setOpen] = useState(false)

    const usersChunks = _.chunk(users, 10)

    const notificationButtonClicked = () => {
        client.raids.findMissingRaidSubscriptions(props.raidId).then(resp => {
            setUsers(resp.data.map(u => ({ ...u, selected: true })))
            setOpen(true)
        })
    }

    const checkboxClicked = (user: User) => {
        setUsers(users.map(u => (u !== user ? u : { ...u, selected: !u.selected })))
    }

    const sendNotifications = () => {
        client.raids
            .notifyMissingRaidSubscriptions(
                props.raidId,
                users.filter(u => u.selected).map(u => u.id)
            )
            .then(() => {
                setOpen(false)
            })
    }

    return (
        <>
            <Tooltip label="Envoyer des rappels d'inscription">
                <ActionIcon
                    variant="default"
                    size="lg"
                    aria-label="Envoyer des rappels d'inscription"
                    onClick={notificationButtonClicked}
                >
                    <IconBell size={18} />
                </ActionIcon>
            </Tooltip>
            <Modal opened={open} onClose={() => setOpen(false)} title="Envoyer des rappels d'inscription" size="auto">
                <SimpleGrid cols={{ base: 1, sm: Math.max(usersChunks.length, 1) }}>
                    {usersChunks.map(chunk => (
                        <Stack gap="xs" key={chunk[0].id}>
                            {chunk.map(u => (
                                <Checkbox
                                    key={u.id}
                                    label={u.name}
                                    checked={u.selected}
                                    onChange={() => checkboxClicked(u)}
                                />
                            ))}
                        </Stack>
                    ))}
                </SimpleGrid>
                <Group justify="flex-end" mt="md">
                    <Button variant="default" onClick={() => setOpen(false)}>
                        Fermer
                    </Button>
                    <Button onClick={sendNotifications}>Envoyer</Button>
                </Group>
            </Modal>
        </>
    )
}
