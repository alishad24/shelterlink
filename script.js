function initMap() {
  // Center the map on the Bay Area
  const bayArea = { lat: 37.7749, lng: -122.4194 };

  // Create the map
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 9,
    center: bayArea,
  });

  // Example shelter markers
  const shelters = [
    {
      position: { lat: 37.7749, lng: -122.4194 },
      title: "SF Animal Shelter",
      needs: "Food, blankets, volunteers",
    },
    {
      position: { lat: 37.3382, lng: -121.8863 },
      title: "San Jose Rescue Center",
      needs: "Adopters, cleaning supplies",
    },
    {
      position: { lat: 37.8044, lng: -122.2711 },
      title: "Oakland Animal Services",
      needs: "Donations, foster homes",
    },
  ];

  // Loop through shelters and add markers
  shelters.forEach((shelter) => {
    const marker = new google.maps.Marker({
      position: shelter.position,
      map: map,
      title: shelter.title,
    });

    const infoWindow = new google.maps.InfoWindow({
      content: `
        <h3>${shelter.title}</h3>
        <p>Needs: ${shelter.needs}</p>
        <button onclick="openVolunteerForm('${shelter.title}')">
          Volunteer Here
        </button>
        <a href="shelter.html?name=${encodeURIComponent(shelter.title)}">
          More Info
  <      /a>
      `,
    });

    marker.addListener("click", () => {
      infoWindow.open(map, marker);
    });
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

  // Create a new window with the form
  const formWindow = window.open("", "Volunteer Form", "width=400,height=300");
  formWindow.document.write(formHtml);
}

