import { CharacterClass, CharacterSpec, RaidSubscriptionResponse } from "."

export const characterSpecLabels = {
    [CharacterSpec.DRUID_RESTO]: "Druide - Restauration",
    [CharacterSpec.DRUID_BALANCE]: "Druide - Balance",
    [CharacterSpec.DRUID_TANK]: "Druide - Ours",
    [CharacterSpec.DRUID_CAT]: "Druide - Chat",
    [CharacterSpec.WARRIOR_TANK]: "Guerrier - Protection",
    [CharacterSpec.WARRIOR_DPS]: "Guerrier - Fureur",
    [CharacterSpec.PALADIN_PROT]: "Paladin  - Protection",
    [CharacterSpec.PALADIN_HEAL]: "Paladin - Sacré",
    [CharacterSpec.PALADIN_RET]: "Paladin - Vindicte",
    [CharacterSpec.MAGE]: "Mage",
    [CharacterSpec.ROGUE]: "Voleur",
    [CharacterSpec.WARLOCK]: "Démoniste",
    [CharacterSpec.HUNTER]: "Chasseur",
    [CharacterSpec.PRIEST_HEAL]: "Prêtre - Sacré",
    [CharacterSpec.PRIEST_SHADOW]: "Prêtre - Ombre",
    [CharacterSpec.SHAMAN_ENH]: "Chaman - Amélioration",
    [CharacterSpec.SHAMAN_ELEM]: "Chaman - Élémentaire",
    [CharacterSpec.SHAMAN_RESTO]: "Chaman - Restauration",
}
export const CharacterSpecs = (Object.keys(CharacterSpec) as CharacterSpec[]).sort((a, b) =>
    characterSpecLabels[a].localeCompare(characterSpecLabels[b])
)

export const RaidSubscriptionResponses = Object.keys(RaidSubscriptionResponse) as RaidSubscriptionResponse[]
export const raidSubscriptionResponseLabels = {
    [RaidSubscriptionResponse.PRESENT]: "présent",
    [RaidSubscriptionResponse.LATE]: "en retard",
    [RaidSubscriptionResponse.BENCH]: "dispo si besoin",
    [RaidSubscriptionResponse.ABSENT]: "absent",
}

export enum CharacterRole {
    TANK = "TANK",
    MELEE = "MELEE",
    RANGED = "RANGED",
    HEAL = "HEAL",
}
export const characterRoleLabels = {
    [CharacterRole.TANK]: "Tank",
    [CharacterRole.MELEE]: "CAC",
    [CharacterRole.RANGED]: "Ranged",
    [CharacterRole.HEAL]: "Heal",
}
export const specToRoleMapping = {
    [CharacterSpec.DRUID_RESTO]: CharacterRole.HEAL,
    [CharacterSpec.DRUID_BALANCE]: CharacterRole.RANGED,
    [CharacterSpec.DRUID_TANK]: CharacterRole.TANK,
    [CharacterSpec.DRUID_CAT]: CharacterRole.MELEE,
    [CharacterSpec.WARRIOR_TANK]: CharacterRole.TANK,
    [CharacterSpec.WARRIOR_DPS]: CharacterRole.MELEE,
    [CharacterSpec.PALADIN_PROT]: CharacterRole.TANK,
    [CharacterSpec.PALADIN_HEAL]: CharacterRole.HEAL,
    [CharacterSpec.PALADIN_RET]: CharacterRole.MELEE,
    [CharacterSpec.MAGE]: CharacterRole.RANGED,
    [CharacterSpec.ROGUE]: CharacterRole.MELEE,
    [CharacterSpec.WARLOCK]: CharacterRole.RANGED,
    [CharacterSpec.HUNTER]: CharacterRole.RANGED,
    [CharacterSpec.PRIEST_HEAL]: CharacterRole.HEAL,
    [CharacterSpec.PRIEST_SHADOW]: CharacterRole.RANGED,
    [CharacterSpec.SHAMAN_ENH]: CharacterRole.MELEE,
    [CharacterSpec.SHAMAN_ELEM]: CharacterRole.RANGED,
    [CharacterSpec.SHAMAN_RESTO]: CharacterRole.HEAL,
}

export const specToClassMapping = {
    [CharacterSpec.DRUID_RESTO]: CharacterClass.DRUID,
    [CharacterSpec.DRUID_BALANCE]: CharacterClass.DRUID,
    [CharacterSpec.DRUID_TANK]: CharacterClass.DRUID,
    [CharacterSpec.DRUID_CAT]: CharacterClass.DRUID,
    [CharacterSpec.WARRIOR_TANK]: CharacterClass.WARRIOR,
    [CharacterSpec.WARRIOR_DPS]: CharacterClass.WARRIOR,
    [CharacterSpec.PALADIN_PROT]: CharacterClass.PALADIN,
    [CharacterSpec.PALADIN_HEAL]: CharacterClass.PALADIN,
    [CharacterSpec.PALADIN_RET]: CharacterClass.PALADIN,
    [CharacterSpec.MAGE]: CharacterClass.MAGE,
    [CharacterSpec.ROGUE]: CharacterClass.ROGUE,
    [CharacterSpec.WARLOCK]: CharacterClass.WARLOCK,
    [CharacterSpec.HUNTER]: CharacterClass.HUNTER,
    [CharacterSpec.PRIEST_HEAL]: CharacterClass.PRIEST,
    [CharacterSpec.PRIEST_SHADOW]: CharacterClass.PRIEST,
    [CharacterSpec.SHAMAN_ENH]: CharacterClass.SHAMAN,
    [CharacterSpec.SHAMAN_ELEM]: CharacterClass.SHAMAN,
    [CharacterSpec.SHAMAN_RESTO]: CharacterClass.SHAMAN,
}

/** the specs that can be used as off-spec for a character whose main spec is the given one */
export const offSpecCandidates = (spec: CharacterSpec) =>
    CharacterSpecs.filter(s => s !== spec && specToClassMapping[s] === specToClassMapping[spec])

/** standard WoW class colors, shaman lightened a bit to stay readable on the dark background */
export const classColors = {
    [CharacterClass.WARRIOR]: "#C69B6D",
    [CharacterClass.PALADIN]: "#F48CBA",
    [CharacterClass.HUNTER]: "#AAD372",
    [CharacterClass.ROGUE]: "#FFF468",
    [CharacterClass.PRIEST]: "#FFFFFF",
    [CharacterClass.SHAMAN]: "#2E8FFF",
    [CharacterClass.MAGE]: "#3FC7EB",
    [CharacterClass.WARLOCK]: "#8788EE",
    [CharacterClass.DRUID]: "#FF7C0A",
}

export const specColor = (spec: CharacterSpec) => classColors[specToClassMapping[spec]]
