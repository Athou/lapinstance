import { ActionIcon, Card, Group, Text, Title, Tooltip } from "@mantine/core"
import { IconCircleCheck, IconEdit, IconStar, IconTrash } from "@tabler/icons-react"
import type { UserCharacter } from "../../api"
import { characterSpecLabels, specColor } from "../../api/utils"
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
    <Card shadow="sm" style={{ borderTop: `3px solid ${specColor(props.character.spec)}` }}>
        <Group gap="xs" wrap="nowrap">
            {props.character.main && (
                <Tooltip label="Main">
                    <IconCircleCheck size={18} color="var(--mantine-color-gold-5)" />
                </Tooltip>
            )}
            <Title order={4} style={{ flexGrow: 1, color: specColor(props.character.spec) }}>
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
        <Group gap="xs" mt="xs">
            <SpecIcon spec={props.character.spec} size={24} />
            <Text>{characterSpecLabels[props.character.spec]}</Text>
        </Group>
        {props.character.offSpec && (
            <Group gap="xs" mt={4}>
                <SpecIcon spec={props.character.offSpec} size={24} />
                <Text c="dimmed">Off-spec : {characterSpecLabels[props.character.offSpec]}</Text>
            </Group>
        )}
    </Card>
)
