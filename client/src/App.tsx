import { Box, Container } from "@mantine/core"
import { HashRouter, Navigate, Route, Routes as RouterRoutes, useParams } from "react-router"
import { Header } from "./components/Header"
import { useSession } from "./hooks/useSession"
import { RaidEditPage } from "./pages/RaidEditPage"
import { RaidNewPage } from "./pages/RaidNewPage"
import { RaidPage } from "./pages/RaidPage"
import { RaidsPage } from "./pages/RaidsPage"
import { UserPage } from "./pages/UserPage"
import { UsersPage } from "./pages/UsersPage"
import { Routes } from "./Routes"

const RaidPageRoute = () => <RaidPage raidId={Number(useParams().raidId)} />
const RaidEditPageRoute = () => <RaidEditPage raidId={Number(useParams().raidId)} />
const UserPageRoute = () => {
    const userId = Number(useParams().userId)
    return <UserPage key={userId} userId={userId} />
}
const ProfilePageRoute = () => <UserPage userId={useSession().user.id} />

const App = () => (
    <HashRouter>
        <Header />
        <Container size="xl" pb="xl">
            <Box mt="lg">
                <RouterRoutes>
                    <Route path={Routes.raid.list.template} element={<RaidsPage />} />
                    <Route path={Routes.raid.new.template} element={<RaidNewPage />} />
                    <Route path={Routes.raid.show.template} element={<RaidPageRoute />} />
                    <Route path={Routes.raid.edit.template} element={<RaidEditPageRoute />} />

                    <Route path={Routes.user.list.template} element={<UsersPage />} />
                    <Route path={Routes.user.show.template} element={<UserPageRoute />} />

                    <Route path={Routes.profile.template} element={<ProfilePageRoute />} />

                    <Route path="*" element={<Navigate to={Routes.raid.list.create({})} replace />} />
                </RouterRoutes>
            </Box>
        </Container>
    </HashRouter>
)

export default App
