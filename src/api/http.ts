async function fetchData<T>(url: string, signal?: AbortSignal) : Promise<T>{
    const response = await fetch(url, { signal })  // fetch ждёт объект
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`)
    }
    return response.json() as Promise<T>
}

export default fetchData;