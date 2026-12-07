import { Button, Card, Group, Stack, TextInput } from "@mantine/core"
import type { FormEvent } from "react"
import { useState } from "react"
import type { CharacterSpec, UserCharacter } from "../../api"
import { CharacterSpecs, offSpecCandidates } from "../../api/utils"
import { useSession } from "../../hooks/useSession"
import { SpecSelect } from "../spec-icons/SpecSelect"

export const CharacterEdit = (props: {
    character: UserCharacter
    saving: boolean
    onSave: (character: UserCharacter) => void
    onCancel: () => void
}) => {
    const [name, setName] = useState(props.character.name)
    const [spec, setSpec] = useState(props.character.spec)
    const [offSpec, setOffSpec] = useState(props.character.offSpec)

    const session = useSession()

    const offSpecs = offSpecCandidates(spec)

    const handleSpecChange = (newSpec: CharacterSpec) => {
        setSpec(newSpec)
        // the off-spec must stay another spec of the same class
        if (offSpec && !offSpecCandidates(newSpec).includes(offSpec)) setOffSpec(undefined)
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        props.onSave({
            id: props.character.id,
            name,
            spec,
            offSpec,
            main: props.character.main,
            user: session.user,
        })
    }

    return (
        <Card shadow="sm">
            <form onSubmit={handleSubmit}>
                <Stack gap="sm">
                    <TextInput label="Nom" required value={name} onChange={e => setName(e.currentTarget.value)} />

                    <SpecSelect
                        label="Spec"
                        specs={CharacterSpecs}
                        value={spec}
                        onChange={s => s && handleSpecChange(s)}
                    />

                    {offSpecs.length > 0 && (
                        <SpecSelect
                            label="Off-spec"
                            specs={offSpecs}
                            value={offSpec}
                            onChange={setOffSpec}
                            emptyLabel="Aucune"
                        />
                    )}

                    <Group gap="xs">
                        <Button type="submit" loading={props.saving}>
                            Sauver
                        </Button>
                        <Button variant="default" onClick={props.onCancel} disabled={props.saving}>
                            Annuler
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Card>
    )
}
