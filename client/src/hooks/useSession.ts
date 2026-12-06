import { atom, useAtomValue } from "jotai"
import type { User, UserRole } from "../api"
import { client } from "../api/client"

type Session = {
    user: User
    roles: UserRole[]
    hasRole: (role: UserRole) => boolean
}

const sessionAtom = atom(async (): Promise<Session> => {
    const resp = await client.sessions.getCurrentUser()
    return {
        user: resp.data.user,
        roles: resp.data.roles,
        hasRole: role => resp.data.roles.some(r => r === role),
    }
})

export const useSession = () => useAtomValue(sessionAtom)
