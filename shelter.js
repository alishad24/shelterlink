// Get URL parameters to see which shelter was selected
const params = new URLSearchParams(window.location.search);
const shelterName = params.get("name");

// Example shelter data
const shelters = {
  "SF Animal Shelter": {
    description: "A large shelter in San Francisco caring for hundreds of animals.",
    needs: "Food, blankets, volunteers"
  },
  "San Jose Rescue Center": {
    description: "A rescue center focused on saving stray dogs and cats.",
    needs: "Adopters, cleaning supplies"
  },
  "Oakland Animal Services": {
    description: "Provides care and adoption services in Oakland.",
    needs: "Donations, foster homes"
  }
};

// Find the shelter data
const shelter = shelters[shelterName];

// Update the page
if (shelter) {
  document.getElementById("shelter-name").textContent = shelterName;
  document.getElementById("shelter-description").textContent = shelter.description;
  document.getElementById("shelter-needs").textContent = "Needs: " + shelter.needs;
} else {
  document.getElementById("shelter-name").textContent = "Shelter Not Found";
  document.getElementById("shelter-description").textContent = "";
}
