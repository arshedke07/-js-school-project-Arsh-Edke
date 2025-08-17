export function showModal(event) {
    const modalTitle = document.getElementById("eventModalLabel");
    const modalBody = document.getElementById("eventModalBody");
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
//# sourceMappingURL=modal.js.map