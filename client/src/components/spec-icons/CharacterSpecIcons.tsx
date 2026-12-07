import { Tooltip } from "@mantine/core"
import type { UserCharacter } from "../../api"
import { characterSpecLabels } from "../../api/utils"
import { SpecIcon } from "./SpecIcon"

/** main spec icon, followed by a smaller faded off-spec icon if the character has one */
export const CharacterSpecIcons = (props: { character: UserCharacter }) => (
    <>
        <Tooltip label={characterSpecLabels[props.character.spec]}>
            <span>
                <SpecIcon spec={props.character.spec} />
            </span>
        </Tooltip>
        {props.character.offSpec && (
            <Tooltip label={`Off-spec : ${characterSpecLabels[props.character.offSpec]}`}>
                <span style={{ opacity: 0.6, marginLeft: 2 }}>
                    <SpecIcon spec={props.character.offSpec} size={12} />
                </span>
            </Tooltip>
        )}
    </>
)
