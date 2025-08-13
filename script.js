document.addEventListener("DOMContentLoaded", () => {
    const timelineContainer = document.getElementById("timeline");
    const eventModal = new bootstrap.Modal(document.getElementById('eventModal'));
    const modalTitle = document.getElementById("eventModalLabel");
    const modalBody = document.getElementById("eventModalBody");

    // Dark mode toggle
    const toggleBtn = document.getElementById('theme-toggle');
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        toggleBtn.textContent = document.body.classList.contains('dark') ? 'Light Mode' : 'Dark Mode';
    });

    // Fetch and render events
    fetch("events.json")
        .then(response => response.json())
        .then(data => {
            data.forEach(event => {
                const eventDiv = document.createElement("div");
                eventDiv.className = "event bg-white rounded shadow-sm p-3 mb-3";
                eventDiv.style.cursor = "pointer"; // pointer on hover

                // Image + title + other info
                eventDiv.innerHTML = `
                    <img src="${event.image}" alt="${event.title}" 
    style="width: 100%; height: 180px; object-fit: contain; background-color: #f8f9fa; border-radius: 6px; margin-bottom: 10px;">
                    <h3>${event.title}</h3>
                    <small class="text-muted">${event.year} — ${event.category}</small>
                    <div class="skill-progress mt-2" style="background: #ddd; height: 6px; border-radius: 4px;">
                        <div style="width: ${event.progress}%; height: 100%; background: #007bff; border-radius: 4px;"></div>
                    </div>
                `;

                // Click handler to open modal
                eventDiv.addEventListener("click", () => {
                    modalTitle.textContent = event.title;
                    modalBody.innerHTML = `
                        <p><strong>Year:</strong> ${event.year}</p>
                        <p><strong>Category:</strong> ${event.category}</p>
                        <p>${event.description}</p>
                    `;
                    eventModal.show();
                });

                timelineContainer.appendChild(eventDiv);
            });
        })
        .catch(err => {
            console.error("Error loading JSON:", err);
            timelineContainer.innerHTML = "<p>Could not load skill progress.</p>";
        });
});