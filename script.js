const stylistSchedule = {
  "Vivian Santos": ["10:00", "11:30", "14:00", "16:30"],
  "Vincent Santos": ["09:30", "11:30", "13:00", "15:30", "18:00"],
  "George Gray": ["10:00", "12:00", "14:00", "17:00", "19:00"]
};

const stylistSelect = document.getElementById("stylistSelect");
const timeSelect = document.getElementById("timeSelect");
const dateInput = document.getElementById("dateInput");
const bookingForm = document.getElementById("bookingForm");
const bookingSummary = document.getElementById("bookingSummary");


const today = new Date().toISOString().split("T")[0];
dateInput.min = today;
dateInput.value = today;


function updateAvailableTimes() {
  const selectedStylist = stylistSelect.value;
  let availableTimes = [];

  if (selectedStylist === "any") {

    const allSlots = Object.values(stylistSchedule).flat();
    availableTimes = [...new Set(allSlots)].sort();
  } else {
    availableTimes = stylistSchedule[selectedStylist] || [];
  }

  timeSelect.innerHTML = "";
  availableTimes.forEach((time) => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    timeSelect.appendChild(option);
  });
}


function assignStylistForTime(time) {
  const availableStylists = Object.keys(stylistSchedule).filter((stylist) =>
    stylistSchedule[stylist].includes(time)
  );
  
  const randomIndex = Math.floor(Math.random() * availableStylists.length);
  return availableStylists[randomIndex];
}


updateAvailableTimes();
stylistSelect.addEventListener("change", updateAvailableTimes);


bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const service = document.getElementById("serviceSelect").value;
  const chosenStylist = stylistSelect.value;
  const date = dateInput.value;
  const time = timeSelect.value;
  const name = document.getElementById("clientName").value;

  const finalStylist =
    chosenStylist === "any" ? assignStylistForTime(time) : chosenStylist;

  bookingSummary.innerHTML = `
    <p>Thank you, <strong>${name}</strong>! Your visit at <strong>Vivian &amp; Vincent Hair Studio</strong> is reserved.</p>
    <ul class="list-unstyled mb-0">
      <li><strong>Service:</strong> ${service}</li>
      <li><strong>Stylist:</strong> ${finalStylist}</li>
      <li><strong>Date:</strong> ${date} at ${time}</li>
      <li><strong>Location:</strong> ul. Krupnicza 30, Kraków</li>
    </ul>
  `;

  const modal = new bootstrap.Modal(document.getElementById("bookingModal"));
  modal.show();
  bookingForm.reset();
  dateInput.value = today;
  updateAvailableTimes();
});

const navLinks = document.querySelectorAll("#mainNavbar .nav-link");
const navCollapse = document.getElementById("mainNavbar");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (navCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    }
  });
});