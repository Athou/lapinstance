import { Button, Group, Modal } from "@mantine/core"
import type { ReactNode } from "react"

export const ConfirmModal = (props: {
    opened: boolean
    confirmLabel: string
    onConfirm: () => void
    onCancel: () => void
    children: ReactNode
}) => (
    <Modal opened={props.opened} onClose={props.onCancel} withCloseButton={false} centered>
        {props.children}
        <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={props.onCancel}>
                Annuler
            </Button>
            <Button color="red" onClick={props.onConfirm}>
                {props.confirmLabel}
            </Button>
        </Group>
    </Modal>
)
