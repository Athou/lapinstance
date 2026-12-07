import { Table, Text } from "@mantine/core"
import { IconCheck, IconX } from "@tabler/icons-react"
import _ from "lodash"
import { Fragment, useEffect, useState } from "react"
import { useNavigate } from "react-router"
import type { UserCharacter } from "../api"
import { client } from "../api/client"
import { Loader } from "../components/Loader"
import { PageTitle } from "../components/PageTitle"
import { CharacterSpecIcons } from "../components/spec-icons/CharacterSpecIcons"
import { Routes } from "../Routes"

const CharacterName = (props: { name: string }) => (
    <Text span ml={4} mr="xs">
        {props.name}
    </Text>
)

export const UsersPage = () => {
    const [userCharacters, setUserCharacters] = useState<UserCharacter[]>([])
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        setLoading(true)

        client.userCharacters
            .findAllUserCharacters()
            .then(resp =>
                setUserCharacters(
                    _.sortBy(
                        resp.data,
                        c => c.user.disabled,
                        c => c.spec,
                        c => c.name
                    )
                )
            )
            .finally(() => setLoading(false))
    }, [])

    const row = (char: UserCharacter) => {
        const rerolls = userCharacters
            .filter(c => !c.main && c.user.id === char.user.id)
            .sort((a, b) => a.name.localeCompare(b.name))

        return (
            <Table.Tr
                key={char.id}
                style={{ cursor: "pointer" }}
                onClick={() => navigate(Routes.user.show.create({ userId: String(char.user.id) }))}
            >
                <Table.Td>
                    <CharacterSpecIcons character={char} />
                    <CharacterName name={char.name} />
                </Table.Td>
                <Table.Td>
                    {rerolls.map(r => (
                        <Fragment key={r.id}>
                            <CharacterSpecIcons character={r} />
                            <CharacterName name={r.name} />
                        </Fragment>
                    ))}
                </Table.Td>
                <Table.Td>
                    {char.user.disabled ? (
                        <IconX size={18} color="var(--mantine-color-red-6)" />
                    ) : (
                        <IconCheck size={18} color="var(--mantine-color-green-6)" />
                    )}
                </Table.Td>
            </Table.Tr>
        )
    }

    if (loading) return <Loader />
    return (
        <>
            <PageTitle>Joueurs</PageTitle>
            <Table highlightOnHover>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Joueur</Table.Th>
                        <Table.Th>Rerolls</Table.Th>
                        <Table.Th>Actif</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>{userCharacters.filter(c => c.main).map(c => row(c))}</Table.Tbody>
            </Table>
        </>
    )
}
