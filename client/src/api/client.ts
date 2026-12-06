import { Client } from "@stomp/stompjs"
import type { AxiosError } from "axios"
import axios from "axios"
import { notifyError } from "../notifications"
import {
    AxiosRaidControllerClient,
    AxiosRaidTextChannelControllerClient,
    AxiosRaidTypeControllerClient,
    AxiosSessionControllerClient,
    AxiosSystemControllerClient,
    AxiosUserCharacterControllerClient,
    AxiosUserControllerClient,
} from "."

const LOGIN_URL = "/oauth2/authorization/discord"

const axiosInstance = axios.create({
    // tells the server this is an api call: it answers 401 instead of redirecting to the login page
    headers: { "X-Requested-With": "XMLHttpRequest" },
})
axiosInstance.interceptors.response.use(
    response => response,
    (error: AxiosError<{ message?: string }>) => {
        if (error.response?.status === 401) {
            // not logged in or session expired, navigate the whole page to the discord login
            window.location.href = LOGIN_URL
            // never settle, the page is being replaced
            return new Promise(() => {})
        }

        notifyError(`Erreur: ${error.response?.data.message}`)
        return Promise.reject(error)
    }
)

const currentUrl = new URL(window.location.href)
const wsProtocol = currentUrl.protocol === "http:" ? "ws" : "wss"
// local dev proxy doesn't seem to work for websockets, bypass it
const wsPort = currentUrl.hostname === "localhost" ? "8760" : currentUrl.port
const wsUrl = `${wsProtocol}://${currentUrl.hostname}:${wsPort}/ws`

export const client = {
    raids: new AxiosRaidControllerClient("/", axiosInstance),
    raidTypes: new AxiosRaidTypeControllerClient("/", axiosInstance),
    raidTextChannels: new AxiosRaidTextChannelControllerClient("/", axiosInstance),
    sessions: new AxiosSessionControllerClient("/", axiosInstance),
    users: new AxiosUserControllerClient("/", axiosInstance),
    userCharacters: new AxiosUserCharacterControllerClient("/", axiosInstance),
    system: new AxiosSystemControllerClient("/", axiosInstance),
    newWsClient: () => new Client({ brokerURL: wsUrl }),
}
