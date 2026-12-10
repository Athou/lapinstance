import { ActionIcon, Box, Container, Divider, Group, Title, Tooltip, UnstyledButton } from "@mantine/core"
import { IconLogout, IconRefresh } from "@tabler/icons-react"
import { useMatch, useNavigate } from "react-router"
import { UserRole } from "../api"
import { useReconnect } from "../api/queries"
import { useSession } from "../hooks/useSession"
import { notifySuccess } from "../notifications"
import { Routes } from "../Routes"

const NavButton = (props: { active: boolean; label: string; onClick: () => void }) => (
    <UnstyledButton className="lap-nav-link" data-active={props.active || undefined} onClick={props.onClick}>
        {props.label}
    </UnstyledButton>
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
        <Box className="lap-header">
            <Container size="xl">
                <Group justify="space-between" gap={0}>
                    <Group gap="xs">
                        <UnstyledButton onClick={() => navigate(Routes.raid.list.create({}))}>
                            <Title order={4} className="lap-logo">
                                Lapinstance
                            </Title>
                        </UnstyledButton>
                        <Divider orientation="vertical" mx="xs" />
                        <NavButton
                            active={raidLinkActive}
                            label="Raids"
                            onClick={() => navigate(Routes.raid.list.create({}))}
                        />
                        <NavButton
                            active={usersLinkActive}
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
            </Container>
        </Box>
    )
}
