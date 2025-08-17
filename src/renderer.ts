import type { EventData } from "./types.js";
import { showModal } from "./modal.js";

export function renderEvents(events: EventData[], container: HTMLElement) {
  events.forEach(event => {
    const eventDiv = document.createElement("div");
    eventDiv.className = "event bg-white rounded shadow-sm p-3 mb-3";
    eventDiv.style.cursor = "pointer";

    eventDiv.innerHTML = `
      <img src="${event.image}" alt="${event.title}" 
        style="width: 100%; height: 180px; object-fit: contain; background-color: #f8f9fa; border-radius: 6px; margin-bottom: 10px;">
      <h3>${event.title}</h3>
      <small class="text-muted">${event.year} — ${event.category}</small>
      <div class="skill-progress mt-2" style="background: #ddd; height: 6px; border-radius: 4px;">
        <div style="width: ${event.progress}%; height: 100%; background: #007bff; border-radius: 4px;"></div>
      </div>
    `;

    eventDiv.addEventListener("click", () => showModal(event));
    container.appendChild(eventDiv);
  });
}