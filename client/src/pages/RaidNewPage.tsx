import { useRaidTextChannels } from "../api/queries"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import { RaidEdit } from "../components/raids/RaidEdit"

export const RaidNewPage = () => {
    const raidTextChannels = useRaidTextChannels()

    if (!raidTextChannels.data) return <Loader />
    return (
        <>
            <PageTitle>Nouveau raid</PageTitle>
            <RaidEdit raidTextChannels={raidTextChannels.data} />
        </>
    )
}
