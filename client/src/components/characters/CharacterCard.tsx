import { ActionIcon, Card, Group, Text, Title, Tooltip } from "@mantine/core"
import { IconCircleCheck, IconEdit, IconStar, IconTrash } from "@tabler/icons-react"
import type { UserCharacter } from "../../api"
import { characterSpecLabels } from "../../api/utils"
import { SpecIcon } from "../spec-icons/SpecIcon"

export const CharacterCard = (props: {
    character: UserCharacter
    editable: boolean
    deletable: boolean
    loading: boolean
    onEdit: () => void
    onSetMain: () => void
    onDelete: () => void
}) => (
    <Card withBorder shadow="sm">
        <Group gap="xs" wrap="nowrap">
            {props.character.main && <IconCircleCheck size={18} />}
            <Title order={5} style={{ flexGrow: 1 }}>
                {props.character.name}
            </Title>
            {props.editable && !props.character.main && (
                <Tooltip label="Définir comme main">
                    <ActionIcon
                        variant="default"
                        size="lg"
                        aria-label="Définir comme main"
                        disabled={props.loading}
                        onClick={props.onSetMain}
                    >
                        <IconStar size={18} />
                    </ActionIcon>
                </Tooltip>
            )}
            {props.editable && (
                <ActionIcon
                    variant="default"
                    size="lg"
                    aria-label="Modifier"
                    disabled={props.loading}
                    onClick={props.onEdit}
                >
                    <IconEdit size={18} />
                </ActionIcon>
            )}
            {props.deletable && (
                <Tooltip label="Supprimer">
                    <ActionIcon
                        variant="default"
                        color="red"
                        size="lg"
                        aria-label="Supprimer"
                        disabled={props.loading}
                        onClick={props.onDelete}
                    >
                        <IconTrash size={18} />
                    </ActionIcon>
                </Tooltip>
            )}
        </Group>
        <Group gap="xs">
            <SpecIcon spec={props.character.spec} />
            <Text>{characterSpecLabels[props.character.spec]}</Text>
        </Group>
        {props.character.offSpec && (
            <Group gap="xs">
                <SpecIcon spec={props.character.offSpec} />
                <Text c="dimmed">Off-spec : {characterSpecLabels[props.character.offSpec]}</Text>
            </Group>
        )}
    </Card>
)
