import { CharacterSpec, RaidSubscriptionResponse } from "."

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
    [CharacterSpec.DEATH_KNIGHT_BLOOD]: "Chevalier de la mort - Sang",
    [CharacterSpec.DEATH_KNIGHT_FROST]: "Chevalier de la mort - Givre",
    [CharacterSpec.DEATH_KNIGHT_UNHOLY]: "Chevalier de la mort - Impie",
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
    [CharacterSpec.DEATH_KNIGHT_BLOOD]: CharacterRole.TANK,
    [CharacterSpec.DEATH_KNIGHT_FROST]: CharacterRole.MELEE,
    [CharacterSpec.DEATH_KNIGHT_UNHOLY]: CharacterRole.MELEE,
}
