import type { ComboboxItem, OptionsFilter } from "@mantine/core"
import { Select } from "@mantine/core"
import _ from "lodash"
import { useEffect, useState } from "react"
import type { User } from "../api"
import { client } from "../api/client"
import { useSession } from "../hooks/useSession"

const normalizeForSearch = (str: string) => _.deburr(str).toLowerCase()

// accent and case insensitive search
const filter: OptionsFilter = ({ options, search }) =>
    (options as ComboboxItem[]).filter(o => normalizeForSearch(o.label).includes(normalizeForSearch(search)))

export const UserPicker = (props: { label?: string; userId: number; onChange: (id: number) => void }) => {
    const session = useSession()
    const [users, setUsers] = useState<User[]>()

    useEffect(() => {
        client.users.findAllUsers().then(resp => {
            const activeUsers = resp.data.filter(u => u.id === session.user.id || !u.disabled)
            const sortedActiveUsers = _.sortBy(activeUsers, u => u.name.toLowerCase())
            setUsers(sortedActiveUsers)
        })
    }, [session.user.id])

    if (!users) return null
    return (
        <Select
            label={props.label}
            searchable
            allowDeselect={false}
            filter={filter}
            data={users.map(u => ({ value: String(u.id), label: u.name }))}
            value={String(props.userId)}
            onChange={value => value && props.onChange(Number(value))}
        />
    )
}
