export async function fetchData() {
    const apiUrl = import.meta.env.VITE_COUNTRIES_API_URL;
    const apiKey = import.meta.env.VITE_COUNTRIES_API_KEY;

    if (!apiUrl) {
        console.error("Missing VITE_COUNTRIES_API_URL environment variable.");
        return [];
    }

    const headers: HeadersInit = {
        Accept: "application/json",
        "Content-Type": "application/json",
    };

    if (apiKey) {
        headers.Authorization = `Bearer ${apiKey}`;
    }

    try {
        const response = await fetch(apiUrl, {
        method: "GET",
        headers,
        });

        if (!response.ok) {
        let errorDetails = "";
        try {
            const errorJson = await response.json();
            errorDetails = JSON.stringify(errorJson);
        } catch {
            errorDetails = await response.text();
        }
        throw new Error(
            `Response error: ${response.status} - Details: ${errorDetails}`
        );
    }

    const data = await response.json();
    console.log("Data fetched successfully!", data);
    return data;
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error("Data fetch failed:", message);
        return [];
    }
}