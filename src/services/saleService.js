import { fetchData } from "./api";

export function getSales(){
    return fetchData('sales.json')
}