export async function fetchEvents() {
    const response = await fetch("events.json");
    if (!response.ok)
        throw new Error("Failed to fetch events");
    return response.json();
}
//# sourceMappingURL=fetcher.js.map