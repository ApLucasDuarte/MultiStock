import { fetchData } from "./api";

export function getChannels(){
    return fetchData('channels.json')
}