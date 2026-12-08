import { fetchData } from "./api";

export function getProducts(){
    return fetchData('products.json')
}
