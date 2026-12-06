import { ActionIcon, Tooltip } from "@mantine/core"
import { IconClipboard } from "@tabler/icons-react"
import _ from "lodash"
import type { RaidSubscription } from "../../api"
import { CharacterRole, specToRoleMapping } from "../../api/utils"
import { notifyError, notifySuccess } from "../../notifications"

export const RaidParticipantsCopyButton = (props: { subscriptions: RaidSubscription[] }) => {
    const copyButtonClicked = () => {
        const sortedSubscriptions = _.sortBy(
            props.subscriptions,
            s => {
                const spec = s.character?.spec
                if (!spec) return 99

                const role = specToRoleMapping[spec]
                if (role === CharacterRole.TANK) return 0
                if (role === CharacterRole.HEAL) return 1
                return 2
            },
            s => s.character?.spec
        )
        const text = sortedSubscriptions
            .map(sub => {
                const lines = [sub.character?.name]
                const spec = sub.character?.spec
                if (spec) {
                    const role = specToRoleMapping[spec]
                    if (role === CharacterRole.TANK || role === CharacterRole.HEAL) lines.push(role)
                    else lines.push("DPS")
                }
                return lines.join("\t")
            })
            .join("\n")
        navigator.clipboard.writeText(text).then(
            () => notifySuccess("Liste copiée"),
            () => notifyError("Erreur")
        )
    }

    return (
        <Tooltip label="Copier la liste des participants">
            <ActionIcon
                variant="default"
                size="lg"
                aria-label="Copier la liste des participants"
                onClick={copyButtonClicked}
            >
                <IconClipboard size={18} />
            </ActionIcon>
        </Tooltip>
    )
}
