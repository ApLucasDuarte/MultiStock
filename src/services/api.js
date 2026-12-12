const BASE_URL  = '/data';
const DELAY_MS = 500;

const delay =(ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchData(endpoint) {
    //await delay(DELAY_MS);
    const response = await fetch(`${BASE_URL}/${endpoint}`);
    
    if (!response.ok){
        throw new WebTransportError(`Erro ao buscar dados: ${endpoint}`);
    }

    return response.json();
}
