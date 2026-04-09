const BASE_URL = "http://127.0.0.1:8080/api";

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T | null> {
    try {
        const response = await fetch(`${BASE_URL}/${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers,
            },
        })

        if (response.status === 204) {
            console.log(`There's nothing to see!)`)
            return null
        }

        if (!response.ok) {
            const error = await response.text()
            throw new Error(error || "Something went wrong")
        }

        const data = await response.json()
        console.log(data)
        return data

    } catch (error) {
        console.log(`${error} | Something went wrong`)
        throw error
    }
}