// Mobile Menu
const menuButton = document.getElementById("menu-btn");
const nav = document.getElementById("main-nav");

if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
        nav.classList.toggle("active");
    });
}


// Mobile Menu Link Click
const menuLinks = document.querySelectorAll("#main-nav a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (window.innerWidth <= 600) {
            nav.classList.remove("active");
        }
    });
});


// Admission Enquiry Form
const admissionForm = document.getElementById("admission-form");

if (admissionForm) {
    admissionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const studentName = document.getElementById("studentName").value.trim();
        const parentName = document.getElementById("parentName").value.trim();
        const phone = document.getElementById("studentPhone").value.trim();
        const studentClass = document.getElementById("studentClass").value;
        const message = document.getElementById("enquiryMessage").value.trim();

        const whatsappMessage =
            "Hello SCC Institute,%0A%0A" +
            "Admission Enquiry%0A" +
            "Student Name: " + encodeURIComponent(studentName) + "%0A" +
            "Parent/Guardian: " + encodeURIComponent(parentName) + "%0A" +
            "Phone: " + encodeURIComponent(phone) + "%0A" +
            "Class: " + encodeURIComponent(studentClass) + "%0A" +
            "Message: " + encodeURIComponent(message);

        const whatsappURL =
            "https://wa.me/919771891280?text=" + whatsappMessage;

        window.open(whatsappURL, "_blank");
    });
}
// Live Time & Date
function updateDateTime() {

    const now = new Date();

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const time = `${hours}:${minutes}:${seconds}`;

    const date = now.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    const liveTime = document.getElementById("live-time");
    const liveDate = document.getElementById("live-date");

    if (liveTime) {
        liveTime.textContent = time;
    }

    if (liveDate) {
        liveDate.textContent = date;
    }
}

updateDateTime();

setInterval(updateDateTime, 1000);