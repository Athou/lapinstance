import { ActionIcon, Button, Divider, Group, Title, Tooltip } from "@mantine/core"
import { IconFlame, IconLogout, IconRefresh, IconUser, IconUsers } from "@tabler/icons-react"
import type { ReactNode } from "react"
import { useMatch, useNavigate } from "react-router"
import { UserRole } from "../api"
import { useReconnect } from "../api/queries"
import { useSession } from "../hooks/useSession"
import { notifySuccess } from "../notifications"
import { Routes } from "../Routes"

const NavButton = (props: { active: boolean; icon: ReactNode; label: string; onClick: () => void }) => (
    <Button variant={props.active ? "light" : "subtle"} color="gray" leftSection={props.icon} onClick={props.onClick}>
        {props.label}
    </Button>
)

export const Header = () => {
    const navigate = useNavigate()
    const session = useSession()

    const raidLinkActive = !!useMatch(Routes.raid.list.template)
    const usersLinkActive = !!useMatch(Routes.user.list.template)
    const profileLinkActive = !!useMatch(Routes.profile.template)

    const reconnect = useReconnect()
    const refreshDiscordRolesClicked = () => {
        reconnect.mutate(undefined, { onSuccess: () => notifySuccess("Rôles rafraîchis") })
    }

    return (
        <Group
            justify="space-between"
            py="xs"
            style={{ borderBottom: "1px solid var(--mantine-color-default-border)" }}
        >
            <Group gap="xs">
                <Title order={4}>Lapinstance</Title>
                <Divider orientation="vertical" mx="xs" />
                <NavButton
                    active={raidLinkActive}
                    icon={<IconFlame size={16} />}
                    label="Raids"
                    onClick={() => navigate(Routes.raid.list.create({}))}
                />
                <NavButton
                    active={usersLinkActive}
                    icon={<IconUsers size={16} />}
                    label="Joueurs"
                    onClick={() => navigate(Routes.user.list.create({}))}
                />
            </Group>
            <Group gap="xs">
                {session.hasRole(UserRole.ADMIN) && (
                    <Tooltip label="Rafraîchir les rôles Discord">
                        <ActionIcon
                            variant="subtle"
                            color="gray"
                            size="lg"
                            aria-label="Rafraîchir les rôles Discord"
                            loading={reconnect.isPending}
                            onClick={refreshDiscordRolesClicked}
                        >
                            <IconRefresh size={18} />
                        </ActionIcon>
                    </Tooltip>
                )}
                <NavButton
                    active={profileLinkActive}
                    icon={<IconUser size={16} />}
                    label={session.user.name}
                    onClick={() => navigate(Routes.profile.create({}))}
                />
                <Tooltip label="Déconnexion">
                    <ActionIcon
                        variant="subtle"
                        color="gray"
                        size="lg"
                        aria-label="Déconnexion"
                        onClick={() => {
                            window.location.href = "/logout"
                        }}
                    >
                        <IconLogout size={18} />
                    </ActionIcon>
                </Tooltip>
            </Group>
        </Group>
    )
}
