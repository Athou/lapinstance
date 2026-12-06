import { Box, Button, Grid, Group, Switch, Title } from "@mantine/core"
import dayjs from "dayjs"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import type { Raid, RaidSubscription } from "../api"
import { RaidResetDuration, UserRole } from "../api"
import { client } from "../api/client"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import type { RaidReset } from "../components/raids/RaidCalendar"
import { RaidCalendar } from "../components/raids/RaidCalendar"
import { RaidCard } from "../components/raids/RaidCard"
import { useSession } from "../hooks/useSession"
import { Routes } from "../Routes"

export const RaidsPage = () => {
    const [raids, setRaids] = useState<Raid[]>([])
    const [raidResets, setRaidResets] = useState<RaidReset[]>([])
    const [raidResetFilter, setRaidResetFilter] = useState<Map<RaidResetDuration, boolean>>(
        new Map<RaidResetDuration, boolean>()
    )
    const [userSubscriptions, setUserSubscriptions] = useState<RaidSubscription[]>()
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    const session = useSession()
    const showRaid = (raidId: number) => navigate(Routes.raid.show.create({ raidId: String(raidId) }))

    useEffect(() => {
        setLoading(true)

        const raidResetFrom = dayjs().subtract(1, "month").startOf("month").valueOf()
        const raidResetUntil = dayjs().add(1, "month").endOf("month").valueOf()

        Promise.all([
            client.raids.findAllRaids(),
            client.users.findAllSubscriptions(session.user.id),
            client.raidTypes.nextReset(RaidResetDuration.FIVE_DAYS, {
                from: raidResetFrom,
                until: raidResetUntil,
            }),
            client.raidTypes.nextReset(RaidResetDuration.THREE_DAYS, {
                from: raidResetFrom,
                until: raidResetUntil,
            }),
        ])
            .then(([raidsResp, subsResp, fiveDaysResetResp, threeDaysResetResp]) => {
                setRaids(raidsResp.data)
                setUserSubscriptions(subsResp.data)

                const resets: RaidReset[] = []
                resets.push(
                    ...fiveDaysResetResp.data.map(r => ({
                        date: r,
                        label: "5J",
                        raidResetDuration: RaidResetDuration.FIVE_DAYS,
                    }))
                )
                resets.push(
                    ...threeDaysResetResp.data.map(r => ({
                        date: r,
                        label: "3J",
                        raidResetDuration: RaidResetDuration.THREE_DAYS,
                    }))
                )
                setRaidResets(resets)
            })
            .finally(() => setLoading(false))
    }, [session.user.id])

    const now = Date.now()
    const futureRaids = raids.filter(raid => now < raid.date).sort((a, b) => a.date - b.date)
    const filteredRaidResets = raidResets.filter(reset => raidResetFilter.get(reset.raidResetDuration))

    const toggleRaidResetFilter = (duration: RaidResetDuration) => {
        raidResetFilter.set(duration, !raidResetFilter.get(duration))
        setRaidResetFilter(new Map(raidResetFilter))
    }

    if (loading) return <Loader />
    return (
        <>
            <PageTitle>Raids</PageTitle>
            <Grid>
                <Grid.Col span={{ base: 12, md: 3 }}>
                    <Box mb="xl">
                        <Title order={4} mb="sm">
                            Raids à venir
                        </Title>
                        {futureRaids.map(raid => (
                            <RaidCard
                                key={raid.id}
                                raid={raid}
                                userSubscription={userSubscriptions?.find(s => s.raid.id === raid.id)}
                                onClick={raidId => showRaid(raidId)}
                            />
                        ))}
                        {session.hasRole(UserRole.ADMIN) && (
                            <Button onClick={() => navigate(Routes.raid.new.create({}))}>Nouveau raid</Button>
                        )}
                    </Box>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                    <Title order={4} mb="sm">
                        Calendrier
                    </Title>
                    <RaidCalendar raids={raids} resets={filteredRaidResets} onRaidSelect={raidId => showRaid(raidId)} />
                    <Group mt="md">
                        <Switch
                            checked={raidResetFilter.get(RaidResetDuration.FIVE_DAYS) ?? false}
                            onChange={() => toggleRaidResetFilter(RaidResetDuration.FIVE_DAYS)}
                            label="Reset 5J"
                        />
                        <Switch
                            checked={raidResetFilter.get(RaidResetDuration.THREE_DAYS) ?? false}
                            onChange={() => toggleRaidResetFilter(RaidResetDuration.THREE_DAYS)}
                            label="Reset 3J"
                        />
                    </Group>
                </Grid.Col>
            </Grid>
        </>
    )
}
