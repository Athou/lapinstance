import { RaidSubscriptionResponse } from "../../api"
import absent from "./absent.png"
import bench from "./bench.png"
import late from "./late.png"
import present from "./present.png"

const responseToIcon = {
    [RaidSubscriptionResponse.PRESENT]: present,
    [RaidSubscriptionResponse.LATE]: late,
    [RaidSubscriptionResponse.BENCH]: bench,
    [RaidSubscriptionResponse.ABSENT]: absent,
}

export const ResponseIcon = (props: { response: RaidSubscriptionResponse; size?: number }) => (
    <img src={responseToIcon[props.response]} alt="" height={props.size ?? 16} style={{ verticalAlign: "middle" }} />
)
