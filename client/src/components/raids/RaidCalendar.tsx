import type { ScheduleEventData } from "@mantine/schedule"
import { MonthView } from "@mantine/schedule"
import dayjs from "dayjs"
import { useState } from "react"
import type { Raid } from "../../api"
import { RaidResetDuration } from "../../api"
import { raidTypeShortLabels } from "../../api/utils"

export type RaidReset = {
    date: number
    label: string
    raidResetDuration: RaidResetDuration
}

type EventPayload = { type: "raid"; raid: Raid } | { type: "reset"; reset: RaidReset }

export const RaidCalendar = (props: { raids: Raid[]; resets: RaidReset[]; onRaidSelect: (raidId: number) => void }) => {
    const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"))

    const raidEvents: ScheduleEventData[] = props.raids.map(raid => {
        const payload: EventPayload = { type: "raid", raid }
        return {
            id: `raid-${raid.id}`,
            title: `${dayjs(raid.date).format("HH:mm")} ${raidTypeShortLabels[raid.raidType]}${raid.raidSize ?? ""}`,
            start: new Date(raid.date),
            end: dayjs(raid.date).endOf("day").toDate(),
            color: "blue",
            payload,
        }
    })

    const resetEvents: ScheduleEventData[] = props.resets.map(reset => {
        const payload: EventPayload = { type: "reset", reset }
        return {
            id: `reset-${reset.raidResetDuration}-${reset.date}`,
            title: `${dayjs(reset.date).format("HH:mm")} Reset ${reset.label}`,
            start: new Date(reset.date),
            end: new Date(reset.date),
            color: reset.raidResetDuration === RaidResetDuration.FIVE_DAYS ? "#793122" : "#4CA66B",
            variant: "filled",
            payload,
        }
    })

    return (
        <MonthView
            date={date}
            onDateChange={setDate}
            events={[...raidEvents, ...resetEvents]}
            locale="fr"
            labels={{
                today: "Aujourd'hui",
                previous: "Mois précédent",
                next: "Mois suivant",
                more: "Plus",
                moreLabel: count => `+${count} de plus`,
                noEvents: "Aucun événement",
            }}
            // only the month view is used, hide the view selector
            viewSelectProps={{ views: ["month"], style: { display: "none" } }}
            onEventClick={event => {
                const payload = event.payload as EventPayload | undefined
                if (payload?.type === "raid") props.onRaidSelect(payload.raid.id)
            }}
        />
    )
}
