import { Button, Group, NativeSelect, Stack, Textarea } from "@mantine/core"
import { DateTimePicker } from "@mantine/dates"
import dayjs from "dayjs"
import type { FormEvent } from "react"
import { useState } from "react"
import { useNavigate } from "react-router"
import type { Raid, RaidTextChannel, SaveRaidRequest } from "../../api"
import { RaidType } from "../../api"
import { client } from "../../api/client"
import type { Expansion } from "../../api/utils"
import { expansionLabels, getExpansion, raidTypeExpansions, raidTypeLabels } from "../../api/utils"
import { Routes } from "../../Routes"

export const RaidEdit = (props: { raid?: Raid; raidTextChannels: RaidTextChannel[] }) => {
    const newRaidDate = dayjs().hour(20).minute(30).second(0).millisecond(0)
    const datePickerMaxDate = dayjs().add(2, "years").toDate()

    const [expansion, setExpansion] = useState<Expansion>((props.raid && getExpansion(props.raid.raidType)) ?? "wotlk")
    const [raidType, setRaidType] = useState(props.raid?.raidType ?? RaidType.VAULT_OF_ARCHAVON)
    const [raidSize, setRaidSize] = useState(props.raid?.raidSize ?? 25)
    const [raidTextChannelId, setRaidTextChannelId] = useState(
        props.raid?.discordTextChannelId ?? props.raidTextChannels[0]?.id ?? ""
    )
    const [date, setDate] = useState(props.raid?.date ?? newRaidDate.valueOf())
    const [comment, setComment] = useState(props.raid?.comment)
    const [saving, setSaving] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const req: SaveRaidRequest = {
            raidId: props.raid?.id,
            raidType,
            raidSize,
            raidTextChannelId,
            date,
            comment,
        }

        setSaving(true)
        client.raids
            .saveRaid(req)
            .then(() => navigate(Routes.raid.list.create({})))
            .finally(() => setSaving(false))
    }

    const handleCancel = () => navigate(Routes.raid.list.create({}))

    return (
        <form onSubmit={handleSubmit}>
            <Stack gap="sm" maw={500}>
                <NativeSelect
                    label="Extension"
                    value={expansion}
                    onChange={e => setExpansion(e.currentTarget.value as Expansion)}
                    data={Object.entries(expansionLabels).map(([value, label]) => ({ value, label }))}
                />

                <Group gap="xs" align="flex-end">
                    <NativeSelect
                        label="Raid"
                        style={{ flexGrow: 1 }}
                        value={raidType}
                        onChange={e => setRaidType(e.currentTarget.value as RaidType)}
                        data={raidTypeExpansions[expansion].map(type => ({ value: type, label: raidTypeLabels[type] }))}
                    />
                    <NativeSelect
                        aria-label="Taille du raid"
                        value={String(raidSize)}
                        onChange={e => setRaidSize(Number(e.currentTarget.value))}
                        data={["10", "25"]}
                    />
                </Group>

                <NativeSelect
                    label="Channel"
                    value={raidTextChannelId}
                    onChange={e => setRaidTextChannelId(e.currentTarget.value)}
                    data={props.raidTextChannels.map(chan => ({ value: chan.id, label: chan.name }))}
                />

                <DateTimePicker
                    label="Date"
                    valueFormat="dddd DD MMMM YYYY HH:mm"
                    value={new Date(date)}
                    onChange={value => value && setDate(dayjs(value).valueOf())}
                    maxDate={datePickerMaxDate}
                    highlightToday
                />

                <Textarea
                    label="Commentaire"
                    autosize
                    minRows={2}
                    value={comment}
                    onChange={e => setComment(e.currentTarget.value)}
                />

                <Group gap="xs">
                    <Button type="submit" loading={saving}>
                        Enregistrer
                    </Button>
                    <Button variant="default" onClick={handleCancel}>
                        Annuler
                    </Button>
                </Group>
            </Stack>
        </form>
    )
}
