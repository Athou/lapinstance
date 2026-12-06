import { generatePath } from "react-router"

type GeneratePathParams<Path extends string> = NonNullable<Parameters<typeof generatePath<Path>>[1]>

const route = <Path extends string>(template: Path) => ({
    template,
    create: (params: GeneratePathParams<Path>) => generatePath(template, params),
})

export const Routes = {
    raid: {
        list: route("/raids"),
        new: route("/raid/new"),
        show: route("/raid/show/:raidId"),
        edit: route("/raid/edit/:raidId"),
    },
    user: {
        list: route("/users"),
        show: route("/user/:userId"),
    },
    profile: route("/profile"),
}
