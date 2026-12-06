import { CharacterClass } from "../../api"
import deathknight from "./deathknight.png"
import druid from "./druid.png"
import hunter from "./hunter.png"
import mage from "./mage.png"
import paladin from "./paladin.png"
import priest from "./priest.png"
import rogue from "./rogue.png"
import shaman from "./shaman.png"
import warlock from "./warlock.png"
import warrior from "./warrior.png"

const classToIcon = {
    [CharacterClass.DRUID]: druid,
    [CharacterClass.WARRIOR]: warrior,
    [CharacterClass.PALADIN]: paladin,
    [CharacterClass.MAGE]: mage,
    [CharacterClass.ROGUE]: rogue,
    [CharacterClass.WARLOCK]: warlock,
    [CharacterClass.HUNTER]: hunter,
    [CharacterClass.PRIEST]: priest,
    [CharacterClass.SHAMAN]: shaman,
    [CharacterClass.DEATH_KNIGHT]: deathknight,
}

export const ClassIcon = (props: { characterClass: CharacterClass; size?: number }) => (
    <img src={classToIcon[props.characterClass]} alt="" height={props.size ?? 16} style={{ verticalAlign: "middle" }} />
)
