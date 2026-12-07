import { Button, Group, Modal } from "@mantine/core"
import type { ReactNode } from "react"

export const ConfirmModal = (props: {
    opened: boolean
    confirmLabel: string
    onConfirm: () => void
    onCancel: () => void
    loading?: boolean
    children: ReactNode
}) => (
    <Modal opened={props.opened} onClose={props.onCancel} withCloseButton={false} centered>
        {props.children}
        <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={props.onCancel} disabled={props.loading}>
                Annuler
            </Button>
            <Button color="red" onClick={props.onConfirm} loading={props.loading}>
                {props.confirmLabel}
            </Button>
        </Group>
    </Modal>
)
