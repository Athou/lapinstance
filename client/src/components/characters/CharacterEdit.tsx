import { Button, Card, Checkbox, Group, NativeSelect, Stack, TextInput } from "@mantine/core"
import type { FormEvent } from "react"
import { useState } from "react"
import type { CharacterSpec, UserCharacter } from "../../api"
import { CharacterSpecs, characterSpecLabels } from "../../api/utils"
import { useSession } from "../../hooks/useSession"

export const CharacterEdit = (props: {
    character: UserCharacter
    onSave: (character: UserCharacter) => void
    onCancel: () => void
}) => {
    const [name, setName] = useState(props.character.name)
    const [spec, setSpec] = useState(props.character.spec)
    const [main, setMain] = useState(props.character.main)

    const session = useSession()

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        props.onSave({
            id: props.character.id,
            name,
            spec,
            main,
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
                        onChange={e => setSpec(e.currentTarget.value as CharacterSpec)}
                        data={CharacterSpecs.map(s => ({ value: s, label: characterSpecLabels[s] }))}
                    />

                    <Checkbox label="Main" checked={main} onChange={() => setMain(!main)} />

                    <Group gap="xs">
                        <Button type="submit">Sauver</Button>
                        <Button variant="default" onClick={props.onCancel}>
                            Annuler
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Card>
    )
}
