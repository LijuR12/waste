let doctors = [
    { name: "Dr. Kumar", type: "General", exp: 8, rating: 4.5 },
    { name: "Dr. John", type: "Cardiologist", exp: 12, rating: 4.8 },
    { name: "Dr. Priya", type: "Dentist", exp: 6, rating: 4.2 }
];

let selectedDoctor = "";

/* LOGIN */
function login() {
    let u = document.getElementById("u").value;
    let p = document.getElementById("p").value;

    if (u && p) {
        localStorage.setItem("login", "true");
        location.reload();
    } else {
        alert("Enter username & password");
    }
}

/* AUTO LOGIN */
if (localStorage.getItem("login") === "true") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("app").style.display = "block";
    renderDoctors();
    loadBookings();
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("login");
    location.reload();
}

/* DARK MODE */
function toggleMode() {
    document.body.classList.toggle("dark");
}

/* NAVIGATION */
function show(id) {
    document.querySelectorAll(".main > div").forEach(d => d.style.display = "none");
    document.getElementById(id).style.display = "block";
}

/* DOCTORS */
function renderDoctors() {
    let box = document.getElementById("docList");
    box.innerHTML = "";

    doctors.forEach(d => {
        box.innerHTML += `
        <div class="card glass" onclick="selectDoctor('${d.name}')">
            <b>${d.name}</b><br>
            ${d.type}<br>
            ${d.exp} yrs<br>
            ⭐ ${d.rating}
        </div>`;
    });
}

function selectDoctor(name) {
    selectedDoctor = name;
    document.getElementById("selectedDoc").innerText = "Booking for " + name;
    show("booking");
}

/* SLOTS */
function generateSlots() {
    let slots = document.getElementById("slots");
    slots.innerHTML = "";

    let times = ["9AM", "10AM", "11AM", "4PM", "5PM", "6PM"];

    times.forEach(t => {
        slots.innerHTML += `<div class="slot" onclick="book('${t}')">${t}</div>`;
    });
}

/* BOOK */
function book(time) {
    let name = document.getElementById("pname").value;
    let age = document.getElementById("age").value;
    let problem = document.getElementById("problem").value;
    let date = document.getElementById("date").value;

    if (!name || !age || !problem || !date) {
        alert("Fill all details");
        return;
    }

    let data = JSON.parse(localStorage.getItem("bookings") || "[]");

    data.push({
        doctor: selectedDoctor,
        time,
        date,
        name,
        age,
        problem
    });

    localStorage.setItem("bookings", JSON.stringify(data));

    showPopup(`Booked with ${selectedDoctor} at ${time}`);
    loadBookings();
}

/* LOAD BOOKINGS */
function loadBookings() {
    let data = JSON.parse(localStorage.getItem("bookings") || "[]");
    let box = document.getElementById("historyList");

    box.innerHTML = "";

    data.forEach((b, i) => {
        box.innerHTML += `
        <div class="card glass">
            <b>👤 ${b.name}</b><br>
            🩺 ${b.doctor}<br>
            📅 ${b.date}<br>
            ⏰ ${b.time}<br>
            ⚠️ ${b.problem}<br><br>
            <button onclick="cancelBooking(${i})">❌ Cancel</button>
        </div>`;
    });
}

function cancelBooking(i) {
    let data = JSON.parse(localStorage.getItem("bookings") || "[]");
    data.splice(i, 1);
    localStorage.setItem("bookings", JSON.stringify(data));
    loadBookings();
}

/* POPUP */
function showPopup(msg) {
    let p = document.getElementById("popup");
    p.innerHTML = "✅ " + msg;
    p.classList.add("active");

    setTimeout(() => {
        p.classList.remove("active");
    }, 2500);
}

/* CHATBOT */
function chatbot() {
    let input = document.getElementById("msg");
    let msg = input.value.toLowerCase();
    let chat = document.getElementById("chat");

    if (!msg) return;

    chat.innerHTML += `<div>🧑 You: ${msg}</div>`;

    let reply = "";

    if (msg.includes("hi") || msg.includes("hello")) {
        reply = "Hello 👋 Tell symptoms";
    } else if (msg.includes("fever")) {
        reply = "🤒 General Doctor recommended. Opening booking...";
        selectDoctor("Dr. Kumar");
    } else if (msg.includes("heart")) {
        reply = "❤️ Cardiologist needed";
        selectDoctor("Dr. John");
    } else if (msg.includes("tooth")) {
        reply = "🦷 Dentist recommended";
        selectDoctor("Dr. Priya");
    } else {
        reply = "Try: fever / heart / tooth";
    }

    chat.innerHTML += `<div>🤖 ${reply}</div>`;
    chat.scrollTop = chat.scrollHeight;

    input.value = "";
}