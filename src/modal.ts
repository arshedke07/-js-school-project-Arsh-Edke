import type { EventData } from "./types.js";

export function showModal(event: EventData) {
  const modalTitle = document.getElementById("eventModalLabel") as HTMLElement;
  const modalBody = document.getElementById("eventModalBody") as HTMLElement;
  // Bootstrap modal instance
  // @ts-ignore
  const modal = new bootstrap.Modal(document.getElementById("eventModal"));

  modalTitle.textContent = event.title;
  modalBody.innerHTML = `
    <p><strong>Year:</strong> ${event.year}</p>
    <p><strong>Category:</strong> ${event.category}</p>
    <p>${event.description}</p>
  `;
  modal.show();
}