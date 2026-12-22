function initMap() {
  // Center the map on the Bay Area
  const bayArea = [37.7749, -122.4194];

  // Create the map with Leaflet + OpenStreetMap
  const map = L.map("map").setView(bayArea, 9);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  // Example shelter markers from the original ShelterLink project
  const shelters = [
    {
      position: [37.7749, -122.4194],
      title: "SF Animal Shelter",
      needs: "Food, blankets, volunteers",
    },
    {
      position: [37.3382, -121.8863],
      title: "San Jose Rescue Center",
      needs: "Adopters, cleaning supplies",
    },
    {
      position: [37.8044, -122.2711],
      title: "Oakland Animal Services",
      needs: "Donations, foster homes",
    },
  ];

  shelters.forEach((shelter) => {
    const safeTitle = shelter.title.replace(/'/g, "\\'");
    const detailsUrl = `shelter.html?name=${encodeURIComponent(shelter.title)}`;

    L.marker(shelter.position)
      .addTo(map)
      .bindPopup(`
        <h3>${shelter.title}</h3>
        <p>Needs: ${shelter.needs}</p>
        <button onclick="openVolunteerForm('${safeTitle}')">Volunteer Here</button>
        <a href="${detailsUrl}">More Info</a>
      `);
  });
}

function openVolunteerForm(shelterName) {
  // Show a simple form in a popup window
  const formHtml = `
    <h3>Volunteer at ${shelterName}</h3>
    <form action="mailto:alishad468@gmail.com" method="post" enctype="text/plain">
      <label>Your Name:</label><br>
      <input type="text" name="name"><br>
      <label>Your Email:</label><br>
      <input type="email" name="email"><br>
      <input type="submit" value="Send">
    </form>
  `;

  const formWindow = window.open("", "Volunteer Form", "width=400,height=300");
  formWindow.document.write(formHtml);
}

initMap();
