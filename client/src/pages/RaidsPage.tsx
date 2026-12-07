import { Box, Button, Grid, Group, Switch, Title } from "@mantine/core"
import dayjs from "dayjs"
import { useState } from "react"
import { useNavigate } from "react-router"
import { RaidResetDuration, UserRole } from "../api"
import { useRaidResets, useRaids, useUserSubscriptions } from "../api/queries"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import type { RaidReset } from "../components/raids/RaidCalendar"
import { RaidCalendar } from "../components/raids/RaidCalendar"
import { RaidCard } from "../components/raids/RaidCard"
import { useSession } from "../hooks/useSession"
import { Routes } from "../Routes"

export const RaidsPage = () => {
    const [raidResetFilter, setRaidResetFilter] = useState<Map<RaidResetDuration, boolean>>(
        new Map<RaidResetDuration, boolean>()
    )
    const navigate = useNavigate()
    const session = useSession()
    const showRaid = (raidId: number) => navigate(Routes.raid.show.create({ raidId: String(raidId) }))

    const raidResetFrom = dayjs().subtract(1, "month").startOf("month").valueOf()
    const raidResetUntil = dayjs().add(1, "month").endOf("month").valueOf()

    const raidsQuery = useRaids()
    const userSubscriptions = useUserSubscriptions(session.user.id)
    const fiveDaysResets = useRaidResets(RaidResetDuration.FIVE_DAYS, raidResetFrom, raidResetUntil)
    const threeDaysResets = useRaidResets(RaidResetDuration.THREE_DAYS, raidResetFrom, raidResetUntil)

    const raids = raidsQuery.data ?? []
    const raidResets: RaidReset[] = [
        ...(fiveDaysResets.data ?? []).map(r => ({
            date: r,
            label: "5J",
            raidResetDuration: RaidResetDuration.FIVE_DAYS,
        })),
        ...(threeDaysResets.data ?? []).map(r => ({
            date: r,
            label: "3J",
            raidResetDuration: RaidResetDuration.THREE_DAYS,
        })),
    ]

    const now = Date.now()
    const futureRaids = raids.filter(raid => now < raid.date).sort((a, b) => a.date - b.date)
    const filteredRaidResets = raidResets.filter(reset => raidResetFilter.get(reset.raidResetDuration))

    const toggleRaidResetFilter = (duration: RaidResetDuration) => {
        raidResetFilter.set(duration, !raidResetFilter.get(duration))
        setRaidResetFilter(new Map(raidResetFilter))
    }

    if (raidsQuery.isPending || userSubscriptions.isPending || fiveDaysResets.isPending || threeDaysResets.isPending)
        return <Loader />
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
                                userSubscription={userSubscriptions.data?.find(s => s.raid.id === raid.id)}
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
