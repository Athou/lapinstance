import { useRaid, useRaidTextChannels } from "../api/queries"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import { RaidEdit } from "../components/raids/RaidEdit"

export const RaidEditPage = (props: { raidId: number }) => {
    const raid = useRaid(props.raidId)
    const raidTextChannels = useRaidTextChannels()

    if (!raid.data || !raidTextChannels.data) return <Loader />
    return (
        <>
            <PageTitle>Modification d'un raid</PageTitle>
            <RaidEdit raid={raid.data} raidTextChannels={raidTextChannels.data} />
        </>
    )
}
