import { Button, Card, Group, NativeSelect, Stack, TextInput } from "@mantine/core"
import type { FormEvent } from "react"
import { useState } from "react"
import type { CharacterSpec, UserCharacter } from "../../api"
import { CharacterSpecs, characterSpecLabels, offSpecCandidates } from "../../api/utils"
import { useSession } from "../../hooks/useSession"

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
        <Card withBorder shadow="sm">
            <form onSubmit={handleSubmit}>
                <Stack gap="sm">
                    <TextInput label="Nom" required value={name} onChange={e => setName(e.currentTarget.value)} />

                    <NativeSelect
                        label="Spec"
                        value={spec}
                        onChange={e => handleSpecChange(e.currentTarget.value as CharacterSpec)}
                        data={CharacterSpecs.map(s => ({ value: s, label: characterSpecLabels[s] }))}
                    />

                    {offSpecs.length > 0 && (
                        <NativeSelect
                            label="Off-spec"
                            value={offSpec ?? ""}
                            onChange={e =>
                                setOffSpec((e.currentTarget.value || undefined) as CharacterSpec | undefined)
                            }
                            data={[
                                { value: "", label: "Aucune" },
                                ...offSpecs.map(s => ({ value: s, label: characterSpecLabels[s] })),
                            ]}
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
