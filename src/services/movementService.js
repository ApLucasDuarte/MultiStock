import { fetchData } from "./api";

export function getMovements(){
    return fetchData('movements.json')
}