document.addEventListener("DOMContentLoaded", function () {
  const bikeGallery = document.getElementById("bikeGallery");

  // Fetch bikes from the API
  fetch("http://localhost:3000/api/bikes")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch bikes.");
      return res.json();
    })
    .then((data) => {
      if (!data || data.length === 0) {
        bikeGallery.innerHTML = "<p>No bikes available at the moment.</p>";
        return;
      }

      // Populate bike gallery
      bikeGallery.innerHTML = data
        .map(
          (bike) => `
          <div class="col-md-4 mb-4">
            <div class="card animate__animated animate__fadeInUp">
              <img src="${bike.image_path}" class="card-img-top bike-image" alt="${bike.model}" onerror="this.src='images/default-bike.jpg';">
              <div class="card-body text-center">
                <h5 class="card-title">${bike.model}</h5>
                <p class="card-text">${bike.description}</p>
                <p class="card-text"><strong>Status:</strong> ${bike.status}</p>
                <p class="card-text"><strong>Price/Day:</strong> $${bike.price_per_day}</p>
                <a href="booking.html?bikeId=${bike.id}" class="btn btn-success rent-now-btn">Rent Now</a>
              </div>
            </div>
          </div>
        `
        )
        .join("");
    })
    .catch((error) => {
      console.error("Error fetching bikes:", error);
      bikeGallery.innerHTML = "<p>Failed to load bikes. Please try again later.</p>";
    });
     // Fetch notification count from the API
  fetch("http://localhost:3000/api/notifications/count")
  .then((res) => {
    if (!res.ok) throw new Error("Failed to fetch notification count.");
    return res.json();
  })
  .then((data) => {
    // Update the notification count
    notificationCountElement.textContent = data.count || 0;
  })
  .catch((error) => {
    console.error("Error fetching notification count:", error);
    notificationCountElement.textContent = 0; // Default to 0 if there's an error
  });
});

