import { useSuspenseQuery } from "@tanstack/react-query"
import type { Session as ApiSession, User, UserRole } from "../api"
import { client } from "../api/client"
import { queryKeys } from "../api/queries"

type Session = {
    user: User
    roles: UserRole[]
    hasRole: (role: UserRole) => boolean
}

// defined outside of the hook so that the query only recomputes it when the session data changes
const toSession = (session: ApiSession): Session => ({
    user: session.user,
    roles: session.roles,
    hasRole: role => session.roles.some(r => r === role),
})

/** the logged in user, suspends until it is loaded */
export const useSession = () =>
    useSuspenseQuery({
        queryKey: queryKeys.session,
        queryFn: () => client.sessions.getCurrentUser().then(r => r.data),
        // loaded once, never refetched (on focus, navigation, ...)
        staleTime: Number.POSITIVE_INFINITY,
        select: toSession,
    }).data
