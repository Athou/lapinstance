import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type {
    RaidResetDuration,
    SaveRaidRequest,
    SaveRaidSubscriptionRequest,
    SaveUserCharacterRequest,
    SaveUserRequest,
} from "."
import { client } from "./client"

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            // the axios interceptor already shows a notification for each failed request, don't repeat it
            retry: false,
        },
    },
})

/** query keys, hierarchical so that invalidating a prefix also invalidates everything below it */
export const queryKeys = {
    session: ["session"] as const,
    raids: ["raids"] as const,
    raid: (raidId: number) => ["raids", raidId] as const,
    raidSubscriptions: (raidId: number) => ["raids", raidId, "subscriptions"] as const,
    raidMissingSubscriptions: (raidId: number) => ["raids", raidId, "missingSubscriptions"] as const,
    raidResets: (duration: RaidResetDuration, from: number, until: number) =>
        ["raidResets", duration, from, until] as const,
    raidTextChannels: ["raidTextChannels"] as const,
    users: ["users"] as const,
    user: (userId: number) => ["users", userId] as const,
    userCharacters: (userId: number) => ["users", userId, "characters"] as const,
    userSubscriptions: (userId: number) => ["users", userId, "subscriptions"] as const,
    allUserCharacters: ["userCharacters"] as const,
}

// queries
export const useRaids = () =>
    useQuery({ queryKey: queryKeys.raids, queryFn: () => client.raids.findAllRaids().then(r => r.data) })

export const useRaid = (raidId: number) =>
    useQuery({ queryKey: queryKeys.raid(raidId), queryFn: () => client.raids.getRaid(raidId).then(r => r.data) })

export const useRaidSubscriptions = (raidId: number) =>
    useQuery({
        queryKey: queryKeys.raidSubscriptions(raidId),
        queryFn: () => client.raids.findRaidSubscriptions(raidId).then(r => r.data),
    })

export const useRaidMissingSubscriptions = (raidId: number) =>
    useQuery({
        queryKey: queryKeys.raidMissingSubscriptions(raidId),
        queryFn: () => client.raids.findMissingRaidSubscriptions(raidId).then(r => r.data),
        // don't keep the list once the dialog is closed, always fetch a fresh one when it opens
        gcTime: 0,
    })

export const useRaidResets = (duration: RaidResetDuration, from: number, until: number) =>
    useQuery({
        queryKey: queryKeys.raidResets(duration, from, until),
        queryFn: () => client.raidTypes.nextReset(duration, { from, until }).then(r => r.data),
    })

export const useRaidTextChannels = () =>
    useQuery({
        queryKey: queryKeys.raidTextChannels,
        queryFn: () => client.raidTextChannels.getAll().then(r => r.data),
    })

export const useUsers = () =>
    useQuery({ queryKey: queryKeys.users, queryFn: () => client.users.findAllUsers().then(r => r.data) })

export const useUser = (userId: number) =>
    useQuery({ queryKey: queryKeys.user(userId), queryFn: () => client.users.getUser(userId).then(r => r.data) })

export const useUserCharacters = (userId: number) =>
    useQuery({
        queryKey: queryKeys.userCharacters(userId),
        queryFn: () => client.users.findAllUserCharacters(userId).then(r => r.data),
    })

export const useUserSubscriptions = (userId: number) =>
    useQuery({
        queryKey: queryKeys.userSubscriptions(userId),
        queryFn: () => client.users.findAllSubscriptions(userId).then(r => r.data),
    })

export const useAllUserCharacters = () =>
    useQuery({
        queryKey: queryKeys.allUserCharacters,
        queryFn: () => client.userCharacters.findAllUserCharacters().then(r => r.data),
    })

// mutations
// each mutation returns the invalidation promise from onSuccess, so that it stays pending until the data is refreshed
export const useSaveRaid = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (req: SaveRaidRequest) => client.raids.saveRaid(req).then(r => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.raids }),
    })
}

export const useDeleteRaid = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (raidId: number) => client.raids.deleteRaid(raidId),
        onSuccess: (_data, raidId) =>
            Promise.all([
                // don't refetch the deleted raid itself, its page is still displayed until we navigate away
                qc.invalidateQueries({ queryKey: queryKeys.raids, predicate: q => q.queryKey[1] !== raidId }),
                qc.invalidateQueries({ queryKey: queryKeys.users }),
            ]),
    })
}

export const useNotifyMissingRaidSubscriptions = () =>
    useMutation({
        mutationFn: (vars: { raidId: number; userIds: number[] }) =>
            client.raids.notifyMissingRaidSubscriptions(vars.raidId, vars.userIds),
    })

export const useSaveRaidSubscription = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (vars: { raidId: number; req: SaveRaidSubscriptionRequest }) =>
            client.raids.saveRaidSubscription(vars.raidId, vars.req).then(r => r.data),
        onSuccess: (_data, vars) =>
            Promise.all([
                qc.invalidateQueries({ queryKey: queryKeys.raidSubscriptions(vars.raidId) }),
                qc.invalidateQueries({ queryKey: queryKeys.userSubscriptions(vars.req.userId) }),
            ]),
    })
}

export const useSaveUser = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (vars: { userId: number; req: SaveUserRequest }) =>
            client.users.saveUser(vars.userId, vars.req).then(r => r.data),
        onSuccess: () =>
            Promise.all([
                qc.invalidateQueries({ queryKey: queryKeys.users }),
                // characters embed their user
                qc.invalidateQueries({ queryKey: queryKeys.allUserCharacters }),
            ]),
    })
}

/** characters are embedded in many responses (subscriptions, character lists), refresh all of them */
const invalidateCharacters = (qc: QueryClient, userId: number) =>
    Promise.all([
        qc.invalidateQueries({ queryKey: queryKeys.user(userId) }),
        qc.invalidateQueries({ queryKey: queryKeys.allUserCharacters }),
        qc.invalidateQueries({ queryKey: queryKeys.raids }),
    ])

export const useSaveUserCharacter = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (vars: { userId: number; req: SaveUserCharacterRequest }) =>
            client.users.saveUserCharacter(vars.userId, vars.req).then(r => r.data),
        onSuccess: (_data, vars) => invalidateCharacters(qc, vars.userId),
    })
}

export const useDeleteUserCharacter = () => {
    const qc = useQueryClient()
    return useMutation({
        mutationFn: (vars: { userId: number; characterId: number }) =>
            client.users.deleteUserCharacter(vars.userId, vars.characterId),
        onSuccess: (_data, vars) => invalidateCharacters(qc, vars.userId),
    })
}

export const useReconnect = () => useMutation({ mutationFn: () => client.system.reconnect() })
