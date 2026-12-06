import { ActionIcon, Card, Group, Text, Title } from "@mantine/core"
import { IconCircleCheck, IconEdit } from "@tabler/icons-react"
import type { UserCharacter } from "../../api"
import { characterSpecLabels } from "../../api/utils"
import { SpecIcon } from "../spec-icons/SpecIcon"

export const CharacterCard = (props: { character: UserCharacter; editable: boolean; onEdit: () => void }) => (
    <Card withBorder shadow="sm">
        <Group gap="xs" wrap="nowrap">
            {props.character.main && <IconCircleCheck size={18} />}
            <Title order={5} style={{ flexGrow: 1 }}>
                {props.character.name}
            </Title>
            {props.editable && (
                <ActionIcon variant="default" size="lg" aria-label="Modifier" onClick={props.onEdit}>
                    <IconEdit size={18} />
                </ActionIcon>
            )}
        </Group>
        <Group gap="xs">
            <SpecIcon spec={props.character.spec} />
            <Text>{characterSpecLabels[props.character.spec]}</Text>
        </Group>
    </Card>
)
