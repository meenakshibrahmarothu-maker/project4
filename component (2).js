const apiUrl = "https://api.spacexdata.com/v4/launches/latest";

// DOM Elements
const launchName = document.getElementById("launchName");
const rocket = document.getElementById("rocket");
const launchDate = document.getElementById("launchDate");
const success = document.getElementById("success");

const displayName = document.getElementById("displayName");
const displayRocket = document.getElementById("displayRocket");
const displayDate = document.getElementById("displayDate");
const displaySuccess = document.getElementById("displaySuccess");

let launchData = {}; // Store launch data locally for CRUD operations

// Fetch the latest launch
async function fetchLaunch() {
  try {
    const response = await fetch(apiUrl);
    const data = await response.json();
    launchData = {
      name: data.name,
      rocket: data.rocket,
      date: new Date(data.date_utc).toISOString().split('T')[0],
      success: data.success
    };
    updateDisplay();
    fillForm();
  } catch (err) {
    alert("Failed to fetch launch data");
    console.error(err);
  }
}

// Update the display section
function updateDisplay() {
  displayName.textContent = launchData.name || "-";
  displayRocket.textContent = launchData.rocket || "-";
  displayDate.textContent = launchData.date || "-";
  displaySuccess.textContent = launchData.success !== undefined ? launchData.success : "-";
}

// Fill form fields
function fillForm() {
  launchName.value = launchData.name || "";
  rocket.value = launchData.rocket || "";
  launchDate.value = launchData.date || "";
  success.value = launchData.success || "true";
}

// CRUD Operations
document.getElementById("createBtn").addEventListener("click", () => {
  launchData = {
    name: launchName.value,
    rocket: rocket.value,
    date: launchDate.value,
    success: success.value === "true"
  };
  updateDisplay();
  alert("Launch Created!");
});

document.getElementById("updateBtn").addEventListener("click", () => {
  launchData.name = launchName.value;
  launchData.rocket = rocket.value;
  launchData.date = launchDate.value;
  launchData.success = success.value === "true";
  updateDisplay();
  alert("Launch Updated!");
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  launchData = {};
  updateDisplay();
  launchName.value = "";
  rocket.value = "";
  launchDate.value = "";
  success.value = "true";
  alert("Launch Deleted!");
});

// Initialize
fetchLaunch();
