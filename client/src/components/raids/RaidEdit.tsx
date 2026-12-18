import { Button, Group, Select, Stack, Textarea, TextInput } from "@mantine/core"
import { DateTimePicker } from "@mantine/dates"
import { IconHash } from "@tabler/icons-react"
import dayjs from "dayjs"
import type { FormEvent } from "react"
import { useState } from "react"
import { useNavigate } from "react-router"
import type { Raid, RaidTextChannel, SaveRaidRequest } from "../../api"
import { useSaveRaid } from "../../api/queries"
import { Routes } from "../../Routes"

export const RaidEdit = (props: { raid?: Raid; raidTextChannels: RaidTextChannel[] }) => {
    const newRaidDate = dayjs().hour(20).minute(30).second(0).millisecond(0)
    const datePickerMaxDate = dayjs().add(2, "years").toDate()

    const [name, setName] = useState(props.raid?.name ?? "")
    const [raidTextChannelId, setRaidTextChannelId] = useState(
        props.raid?.discordTextChannelId ?? props.raidTextChannels[0]?.id ?? ""
    )
    const [date, setDate] = useState(props.raid?.date ?? newRaidDate.valueOf())
    const [comment, setComment] = useState(props.raid?.comment)

    const navigate = useNavigate()
    const saveRaid = useSaveRaid()

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const req: SaveRaidRequest = {
            raidId: props.raid?.id,
            name,
            raidTextChannelId,
            date,
            comment,
        }

        saveRaid.mutate(req, { onSuccess: () => navigate(Routes.raid.list.create({})) })
    }

    const handleCancel = () => navigate(Routes.raid.list.create({}))

    return (
        <form onSubmit={handleSubmit}>
            <Stack gap="sm" maw={500}>
                <TextInput label="Nom" required value={name} onChange={e => setName(e.currentTarget.value)} />

                <Select
                    label="Channel"
                    value={raidTextChannelId || null}
                    onChange={value => value && setRaidTextChannelId(value)}
                    allowDeselect={false}
                    leftSection={<IconHash size={16} />}
                    renderOption={({ option }) => (
                        <Group gap={6} wrap="nowrap">
                            <IconHash size={14} color="var(--mantine-color-dimmed)" />
                            {option.label}
                        </Group>
                    )}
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
                    <Button type="submit" loading={saveRaid.isPending}>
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
