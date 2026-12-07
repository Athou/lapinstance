import { Box, Button, Grid, Switch, Title } from "@mantine/core"
import { useEffect, useState } from "react"
import type { User, UserCharacter } from "../api"
import { CharacterSpec, UserRole } from "../api"
import { client } from "../api/client"
import { ConfirmModal } from "../components/ConfirmModal"
import { CharacterCard } from "../components/characters/CharacterCard"
import { CharacterEdit } from "../components/characters/CharacterEdit"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import { useSession } from "../hooks/useSession"
import { notifySuccess } from "../notifications"

type EditableUserCharacter = UserCharacter & { editMode: boolean }
const NEW_CHARACTER_ID = 0

export const UserPage = (props: { userId: number }) => {
    const [user, setUser] = useState<User>()
    const [characters, setCharacters] = useState<EditableUserCharacter[]>([])
    const [disablingConfirmationOpen, setDisablingConfirmationOpen] = useState(false)
    const [deletingCharacter, setDeletingCharacter] = useState<UserCharacter>()
    const [loading, setLoading] = useState(false)
    const session = useSession()

    const editable = session.hasRole(UserRole.ADMIN) || session.user.id === props.userId

    const showEditButton = editable
    const showAddButton = editable && characters.filter(c => c.id === 0).length === 0

    const enableUser = () =>
        user && client.users.saveUser(user.id, { disabled: false }).then(resp => setUser(resp.data))
    const disableUser = () => {
        if (user) {
            client.users.saveUser(user.id, { disabled: true }).then(resp => {
                setUser(resp.data)
                setDisablingConfirmationOpen(false)
            })
        }
    }

    const addCharacter = () => {
        if (user) {
            setCharacters(chars => [
                ...chars,
                {
                    id: NEW_CHARACTER_ID,
                    name: "",
                    spec: CharacterSpec.DRUID_BALANCE,
                    main: chars.length === 0,
                    editMode: true,
                    user,
                },
            ])
        }
    }

    const saveCharacter = (char: UserCharacter) => {
        client.users
            .saveUserCharacter(props.userId, {
                characterId: char.id === NEW_CHARACTER_ID ? undefined : char.id,
                name: char.name,
                spec: char.spec,
                offSpec: char.offSpec,
                main: char.main,
            })
            .then(resp => {
                const savedId = char.id === NEW_CHARACTER_ID ? NEW_CHARACTER_ID : resp.data.id
                setCharacters(chars =>
                    chars.map(existing => {
                        if (existing.id === savedId) return { ...resp.data, editMode: false }
                        // only one main character per user, the server demoted the previous one
                        if (resp.data.main && existing.main) return { ...existing, main: false }
                        return existing
                    })
                )
                notifySuccess("Personnage enregistré")
            })
    }

    const setMainCharacter = (char: UserCharacter) => saveCharacter({ ...char, main: true })

    const deleteCharacter = (char: UserCharacter) => {
        client.users.deleteUserCharacter(props.userId, char.id).then(() => {
            setDeletingCharacter(undefined)
            // the server promotes another character when the main one is deleted, reload to get it
            client.users
                .findAllUserCharacters(props.userId)
                .then(resp => setCharacters(resp.data.map(c => ({ ...c, editMode: false }))))
            notifySuccess("Personnage supprimé")
        })
    }

    const editCharacter = (id: number) => {
        setCharacters(chars => chars.map(existing => (existing.id === id ? { ...existing, editMode: true } : existing)))
    }

    const cancelEditCharacter = (id: number) => {
        if (id === NEW_CHARACTER_ID) {
            setCharacters(chars => chars.filter(c => c.id !== NEW_CHARACTER_ID))
        } else {
            setCharacters(chars =>
                chars.map(existing => (existing.id === id ? { ...existing, editMode: false } : existing))
            )
        }
    }

    useEffect(() => {
        setLoading(true)
        Promise.all([client.users.getUser(props.userId), client.users.findAllUserCharacters(props.userId)])
            .then(([userResp, charsResp]) => {
                setUser(userResp.data)
                setCharacters(
                    charsResp.data.map(c => ({
                        ...c,
                        editMode: false,
                    }))
                )
            })
            .finally(() => setLoading(false))
    }, [props.userId])

    if (loading || !user) return <Loader />
    return (
        <>
            <PageTitle>{user.name}</PageTitle>

            {session.hasRole(UserRole.ADMIN) && (
                <Switch
                    mb="md"
                    checked={!user.disabled}
                    label="Actif"
                    onChange={() => (user.disabled ? enableUser() : setDisablingConfirmationOpen(true))}
                />
            )}
            <ConfirmModal
                opened={disablingConfirmationOpen}
                confirmLabel="Désactiver"
                onCancel={() => setDisablingConfirmationOpen(false)}
                onConfirm={() => disableUser()}
            >
                Désactiver le compte de {user.name} ?
            </ConfirmModal>

            <ConfirmModal
                opened={!!deletingCharacter}
                confirmLabel="Supprimer"
                onCancel={() => setDeletingCharacter(undefined)}
                onConfirm={() => deletingCharacter && deleteCharacter(deletingCharacter)}
            >
                Supprimer le personnage {deletingCharacter?.name} ? Ses inscriptions aux raids seront aussi supprimées.
            </ConfirmModal>

            <Title order={4} mb="sm">
                Personnages
            </Title>
            <Grid>
                <Grid.Col span={{ base: 12, md: 6 }}>
                    {characters.map(char => (
                        <Box key={char.id} mb="md">
                            {char.editMode ? (
                                <CharacterEdit
                                    character={char}
                                    onSave={saveCharacter}
                                    onCancel={() => cancelEditCharacter(char.id)}
                                />
                            ) : (
                                <CharacterCard
                                    character={char}
                                    editable={showEditButton}
                                    deletable={session.hasRole(UserRole.ADMIN)}
                                    onEdit={() => editCharacter(char.id)}
                                    onSetMain={() => setMainCharacter(char)}
                                    onDelete={() => setDeletingCharacter(char)}
                                />
                            )}
                        </Box>
                    ))}
                    {showAddButton && <Button onClick={addCharacter}>Créer un personnage</Button>}
                </Grid.Col>
            </Grid>
        </>
    )
}
