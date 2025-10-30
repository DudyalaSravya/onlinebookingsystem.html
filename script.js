const form = document.getElementById("bookingForm");
const bookingsList = document.getElementById("bookingsList");

document.addEventListener("DOMContentLoaded", loadBookings);
form.addEventListener("submit", handleBooking);

function handleBooking(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    if (!name || !email || !service || !date || !time) {
        alert("⚠ Please fill all fields before booking!");
        return;
    }

    const booking = { name, email, service, date, time };
    displayBooking(booking);
    saveBooking(booking);
    form.reset();
    alert("✅ Booking confirmed!");
}

function displayBooking(booking) {
    const li = document.createElement("li");
    li.innerHTML = `
    <div>
      <strong>${booking.service}</strong><br>
      ${booking.name} (${booking.email})<br>
      ${booking.date} • ${booking.time}
    </div>
    <button class="delete-btn">Delete</button>
  `;

    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
        deleteBooking(booking);
    });

    bookingsList.appendChild(li);
}

function saveBooking(booking) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.push(booking);
    localStorage.setItem("bookings", JSON.stringify(bookings));
}

function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings.forEach(displayBooking);
}

function deleteBooking(bookingToDelete) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
    bookings = bookings.filter(
        b =>
            !(
                b.name === bookingToDelete.name &&
                b.email === bookingToDelete.email &&
                b.date === bookingToDelete.date &&
                b.time === bookingToDelete.time
            )
    );
    localStorage.setItem("bookings", JSON.stringify(bookings));
}
