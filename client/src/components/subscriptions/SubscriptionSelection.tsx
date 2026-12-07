import { Button, Group, Radio, Stack, Title } from "@mantine/core"
import type { FormEvent } from "react"
import { useState } from "react"
import type { RaidSubscription, UserCharacter } from "../../api"
import { RaidSubscriptionResponse } from "../../api"
import { raidSubscriptionResponseLabels } from "../../api/utils"
import { ResponseIcon } from "../response-icons/ResponseIcon"
import { SpecIcon } from "../spec-icons/SpecIcon"

export const SubscriptionSelection = (props: {
    subscription?: RaidSubscription
    characters: UserCharacter[]
    saving: boolean
    onSave: (character: UserCharacter | undefined, response: RaidSubscriptionResponse | undefined) => void
}) => {
    const responses = [RaidSubscriptionResponse.LATE, RaidSubscriptionResponse.BENCH, RaidSubscriptionResponse.ABSENT]

    const [selectedCharacter, setSelectedCharacter] = useState(props.subscription?.character)
    const [selectedResponse, setSelectedResponse] = useState(props.subscription?.response)

    const handleChange = (val: string) => {
        const char = props.characters.find(c => String(c.id) === val)
        const resp = responses.find(r => r === val)
        if (char) {
            setSelectedCharacter(char)
            setSelectedResponse(undefined)
        } else {
            setSelectedCharacter(undefined)
            setSelectedResponse(resp)
        }
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        props.onSave(selectedCharacter, selectedResponse)
    }

    const selectedValue = selectedCharacter ? String(selectedCharacter.id) : (selectedResponse ?? null)

    return (
        <>
            <Title order={4} mb="sm">
                Inscription
            </Title>
            <form onSubmit={handleSubmit}>
                <Radio.Group value={selectedValue} onChange={handleChange}>
                    <Stack gap="xs">
                        {props.characters.map(c => (
                            <Radio
                                key={c.id}
                                value={String(c.id)}
                                label={
                                    <Group gap="xs">
                                        <SpecIcon spec={c.spec} />
                                        {c.name}
                                    </Group>
                                }
                            />
                        ))}

                        {responses.map(r => (
                            <Radio
                                key={r}
                                value={r}
                                label={
                                    <Group gap="xs">
                                        <ResponseIcon response={r} />
                                        {raidSubscriptionResponseLabels[r]}
                                    </Group>
                                }
                            />
                        ))}
                    </Stack>
                </Radio.Group>
                <Button type="submit" mt="md" disabled={!selectedCharacter && !selectedResponse} loading={props.saving}>
                    Enregistrer
                </Button>
            </form>
        </>
    )
}
