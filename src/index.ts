import { fetchEvents } from "./fetcher.js";
import { renderEvents } from "./renderer.js";

document.addEventListener("DOMContentLoaded", async () => {
    const timelineContainer = document.getElementById("timeline") as HTMLElement;
    const toggleBtn = document.getElementById("theme-toggle") as HTMLButtonElement;

    // Dark mode toggle
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        toggleBtn.textContent = document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
    });

    // Load and render events
    try {
        const events = await fetchEvents();
        renderEvents(events, timelineContainer);
    } catch (err) {
        console.error("Error loading JSON:", err);
        timelineContainer.innerHTML = "<p>Could not load skill progress.</p>";
    }
});