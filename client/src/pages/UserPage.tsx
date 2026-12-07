import { Box, Button, Grid, Switch, Title } from "@mantine/core"
import { useState } from "react"
import type { UserCharacter } from "../api"
import { CharacterSpec, UserRole } from "../api"
import { useDeleteUserCharacter, useSaveUser, useSaveUserCharacter, useUser, useUserCharacters } from "../api/queries"
import { ConfirmModal } from "../components/ConfirmModal"
import { CharacterCard } from "../components/characters/CharacterCard"
import { CharacterEdit } from "../components/characters/CharacterEdit"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import { useSession } from "../hooks/useSession"
import { notifySuccess } from "../notifications"

const NEW_CHARACTER_ID = 0

export const UserPage = (props: { userId: number }) => {
    const [disablingConfirmationOpen, setDisablingConfirmationOpen] = useState(false)
    const [deletingCharacter, setDeletingCharacter] = useState<UserCharacter>()
    // characters currently displayed as an edit form
    const [editedCharacterIds, setEditedCharacterIds] = useState<Set<number>>(new Set())
    // character being created, not saved yet
    const [newCharacter, setNewCharacter] = useState<UserCharacter>()
    const session = useSession()

    const userQuery = useUser(props.userId)
    const charactersQuery = useUserCharacters(props.userId)
    const saveUserMutation = useSaveUser()
    const saveCharacterMutation = useSaveUserCharacter()
    const deleteCharacterMutation = useDeleteUserCharacter()

    const user = userQuery.data
    const characters = [...(charactersQuery.data ?? []), ...(newCharacter ? [newCharacter] : [])]
    // only one character request at a time, they may all change which character is the main one
    const characterRequestPending = saveCharacterMutation.isPending || deleteCharacterMutation.isPending

    const editable = session.hasRole(UserRole.ADMIN) || session.user.id === props.userId
    const showAddButton = editable && !newCharacter

    const setEditMode = (id: number, editMode: boolean) =>
        setEditedCharacterIds(ids => {
            const newIds = new Set(ids)
            if (editMode) newIds.add(id)
            else newIds.delete(id)
            return newIds
        })

    const enableUser = () => saveUserMutation.mutate({ userId: props.userId, req: { disabled: false } })
    const disableUser = () =>
        saveUserMutation.mutate(
            { userId: props.userId, req: { disabled: true } },
            { onSuccess: () => setDisablingConfirmationOpen(false) }
        )

    const addCharacter = () => {
        if (user) {
            setNewCharacter({
                id: NEW_CHARACTER_ID,
                name: "",
                spec: CharacterSpec.DRUID_BALANCE,
                main: characters.length === 0,
                user,
            })
        }
    }

    const saveCharacter = (char: UserCharacter) =>
        saveCharacterMutation.mutate(
            {
                userId: props.userId,
                req: {
                    characterId: char.id === NEW_CHARACTER_ID ? undefined : char.id,
                    name: char.name,
                    spec: char.spec,
                    offSpec: char.offSpec,
                    main: char.main,
                },
            },
            {
                onSuccess: () => {
                    if (char.id === NEW_CHARACTER_ID) setNewCharacter(undefined)
                    else setEditMode(char.id, false)
                    notifySuccess("Personnage enregistré")
                },
            }
        )

    const setMainCharacter = (char: UserCharacter) => saveCharacter({ ...char, main: true })

    const deleteCharacter = (char: UserCharacter) =>
        deleteCharacterMutation.mutate(
            { userId: props.userId, characterId: char.id },
            {
                onSuccess: () => {
                    setDeletingCharacter(undefined)
                    notifySuccess("Personnage supprimé")
                },
            }
        )

    const cancelEditCharacter = (id: number) => {
        if (id === NEW_CHARACTER_ID) setNewCharacter(undefined)
        else setEditMode(id, false)
    }

    if (!user || charactersQuery.isPending) return <Loader />
    return (
        <>
            <PageTitle>{user.name}</PageTitle>

            {session.hasRole(UserRole.ADMIN) && (
                <Switch
                    mb="md"
                    checked={!user.disabled}
                    disabled={saveUserMutation.isPending}
                    label="Actif"
                    onChange={() => (user.disabled ? enableUser() : setDisablingConfirmationOpen(true))}
                />
            )}
            <ConfirmModal
                opened={disablingConfirmationOpen}
                confirmLabel="Désactiver"
                onCancel={() => setDisablingConfirmationOpen(false)}
                onConfirm={() => disableUser()}
                loading={saveUserMutation.isPending}
            >
                Désactiver le compte de {user.name} ?
            </ConfirmModal>

            <ConfirmModal
                opened={!!deletingCharacter}
                confirmLabel="Supprimer"
                onCancel={() => setDeletingCharacter(undefined)}
                onConfirm={() => deletingCharacter && deleteCharacter(deletingCharacter)}
                loading={deleteCharacterMutation.isPending}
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
                            {char.id === NEW_CHARACTER_ID || editedCharacterIds.has(char.id) ? (
                                <CharacterEdit
                                    character={char}
                                    saving={characterRequestPending}
                                    onSave={saveCharacter}
                                    onCancel={() => cancelEditCharacter(char.id)}
                                />
                            ) : (
                                <CharacterCard
                                    character={char}
                                    editable={editable}
                                    deletable={session.hasRole(UserRole.ADMIN)}
                                    loading={characterRequestPending}
                                    onEdit={() => setEditMode(char.id, true)}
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
