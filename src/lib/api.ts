export const apiFetch = async (url: string, options: RequestInit = {}) => {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers
    };

    const response = await fetch(`http://localhost:8081${url}`, {
        ...options,
        headers
    });

    if (!response.ok) {
        throw new Error("API request failed");
    }

    return response.json();
};