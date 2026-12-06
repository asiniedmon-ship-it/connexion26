
/* =================================
   CONNEXION'26 - MATRIX DIGITAL RAIN
================================= */

const canvas = document.getElementById("matrixCanvas");
const ctx = canvas.getContext("2d");

const characters = "01アイウエオカキクケコサシスセソ";

const fontSize = 16;
let columns;
let drops = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);

    drops = [];

    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -50;
    }
}

function drawMatrix() {

    // Slightly fade previous frames
    ctx.fillStyle = "rgba(3, 6, 12, 0.12)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {

        const character = characters[
            Math.floor(Math.random() * characters.length)
        ];

        // Mostly blue, occasional green
        if (Math.random() > 0.93) {
            ctx.fillStyle = "#48D597";
        } else {
            ctx.fillStyle = "#3699F5";
        }

        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(character, x, y);

        // Reset a stream after it reaches the bottom
        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

setInterval(drawMatrix, 55);

/* =================================
   ENTER THE SYSTEM
================================= */

const enterButton = document.getElementById("enterButton");
const portal = document.getElementById("portalTransition");
const openingScreen = document.querySelector(".opening-screen");
const mainSite = document.getElementById("mainSite");

enterButton.addEventListener("click", function () {

    // Start the portal animation
    portal.classList.add("active");

    // Enter the main website after the animation
    setTimeout(function () {

        openingScreen.style.display = "none";

        mainSite.classList.add("active");

        portal.style.display = "none";

    }, 1200);

});

/* =================================
   MOBILE NAVIGATION
================================= */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);

});


/* =================================
   CONNEXION'26 - LIVE COUNTDOWN
================================= */

// Event date and time in Sri Lanka
const eventDate = new Date("2027-01-22T13:00:00+05:30").getTime();

function updateCountdown() {

    const now = Date.now();

    const difference = eventDate - now;

    if (difference <= 0) {

        document.getElementById("countdown").innerHTML =
            "<p>THE EVENT HAS BEGUN</p>";

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

// Update every second
updateCountdown();

setInterval(updateCountdown, 1000);

/* ============================= */
/* COMPETITION MODAL FUNCTIONALITY */
/* ============================= */

const competitionModal = document.getElementById("competitionModal");
const closeModal = document.getElementById("closeModal");

const competitionButtons = document.querySelectorAll(".details-button");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalParticipation = document.getElementById("modalParticipation");
const modalMethod = document.getElementById("modalMethod");

// Competition information
const competitions = [
    {
        title: "QUIZ COMPETITION",
        description: "Challenge your ICT knowledge and compete with talented students from across Sri Lanka.",
        participation: "Teams of 1–5 members",
        method: "Two rounds",
        deadlineLabel: "PRELIMINARY ROUND",
deadline: "20 DECEMBER 2026",
        guidelines: [
            "Eligibility: Only Grade 12 and Grade 13 students may participate.",
            "Registration deadline: 14 December 2026.",
            "Only one team may register from each school.",
            "Each team may consist of a maximum of five members. Teams with fewer members are permitted.",
            "Round 1: Preliminary online quiz held on 20 December 2026.",
            "Round 2: Qualified teams will compete during the main event on 22 January 2027.",
            "Each round consists of 30 multiple-choice questions.",
            "Using AI tools or any other external resources during the competition is strictly prohibited.",
            "Any violation of the competition rules and regulations will result in immediate disqualification."
        ]
    },

    {
        title: "PRESENTATION",
        description: "Explore the simulation hypothesis and present your perspective through an engaging presentation.",
        participation: "Grade 12 and 13 students",
        method: "Online submission",
        deadlineLabel: "SUBMISSION DEADLINE",
deadline: "31 DECEMBER 2026",
        guidelines: [
            "Eligibility: Only Grade 12 and Grade 13 students may participate.",
            "Registration deadline: 14 December 2026.",
            "Theme: Reprogram Their Perspective, Slide by Slide.",
            "Submission deadline: 31 December 2026.",
            "Only PowerPoint presentations are accepted.",
            "Presentations must contain a maximum of 10 slides.",
            "Participants must explore the idea of the simulation hypothesis theory.",
            "A live presentation or pitch is not required. Only the completed presentation must be submitted."
        ]
    },

    {
        title: "VIDEOGRAPHY",
        description: "Reimagine the world through a creative video inspired by the Connexion'26 theme.",
        participation: "Grade 12 and 13 students",
        method: "Online submission",
        deadlineLabel: "SUBMISSION DEADLINE",
deadline: "8 January 2027",
        guidelines: [
            "Eligibility: Only Grade 12 and Grade 13 students may participate.",
            "Registration deadline: 14 December 2026.",
            "Theme: Reboot: A New Perspective of The World We Don’t See.",
            "Submission deadline: 8 January 2027.",
            "Aspect ratio: 16:9.",
            "Accepted file format: MP4.",
            "Maximum file size: 50 MB.",
            "Filename format: AV_YourName_Videography.",
            "All submitted work must be the participant's own original creation."
        ]
    },

    {
        title: "POSTER DESIGNING",
        description: "Translate the event's futuristic vision into an original and visually compelling poster.",
        participation: "Grade 12 and 13 students",
        method: "Online submission",
        deadlineLabel: "SUBMISSION DEADLINE",
deadline: "31 DECEMBER 2026",
        guidelines: [
            "Eligibility: Only Grade 12 and Grade 13 students may participate.",
            "Registration deadline: 14 December 2026.",
            "Theme: Render Reality Outside the Simulation.",
            "Submission deadline: 31 December 2026.",
            "Aspect ratio: 4:5.",
            "Accepted formats: PNG, JPG, JPEG and PDF.",
            "Maximum file size: 10 MB.",
            "Filename format: AV_YourName_Poster.",
            "All submitted designs must be the participant's own original work."
        ]
    },

    {
        title: "LOGO DESIGNING",
        description: "Create a distinctive digital identity that represents the symbols and possibilities of tomorrow.",
        participation: "Grade 12 and 13 students",
        method: "Online submission",
        deadlineLabel: "SUBMISSION DEADLINE",
deadline: "31 DECEMBER 2026",
        guidelines: [
            "Eligibility: Only Grade 12 and Grade 13 students may participate.",
            "Registration deadline: 14 December 2026.",
            "Theme: Digital Identity: Designing the Symbols of Tomorrow.",
            "Submission deadline: 31 December 2026.",
            "Aspect ratio: 4:5.",
            "Accepted formats: PNG, JPG, JPEG and PDF.",
            "Maximum file size: 10 MB.",
            "Filename format: AV_YourName_Logo.",
            "All submitted designs must be the participant's own original work."
        ]
    },

    {
        title: "ARTICLE WRITING",
        description: "Investigate the simulation hypothesis and express your ideas through an original written article.",
        participation: "Grade 12 and 13 students",
        method: "Online submission",
        deadlineLabel: "SUBMISSION DEADLINE",
deadline: "31 DECEMBER 2026",
        guidelines: [
            "Eligibility: Only Grade 12 and Grade 13 students may participate.",
            "Registration deadline: 14 December 2026.",
            "Theme: The Simulation Hypothesis.",
            "Submission deadline: 31 December 2026.",
            "Articles must not exceed 600 words.",
            "Only PDF files are accepted.",
            "All submissions will be strictly checked for plagiarism.",
            "The submitted article must be the participant's own original work."
        ]
    }
];

// Open the relevant competition modal
competitionButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        const competition = competitions[index];

        modalTitle.textContent = competition.title;
modalDescription.textContent = competition.description;
modalParticipation.textContent = competition.participation;
modalMethod.textContent = competition.method;
// Update competition deadlines
document.getElementById("registrationDeadline").textContent =
    "14 DECEMBER 2026";

document.getElementById("competitionDeadlineLabel").textContent =
    competition.deadlineLabel;

document.getElementById("competitionDeadline").textContent =
    competition.deadline;

// Display the official guidelines
const guidelinesContent = document.getElementById("guidelinesContent");

guidelinesContent.innerHTML = "";

competition.guidelines.forEach((guideline) => {
    const guidelineItem = document.createElement("p");

    guidelineItem.textContent = guideline;

    guidelinesContent.appendChild(guidelineItem);
});
// Show submission button only for competitions with submissions
const submissionButton = document.getElementById("submissionButton");

if (competition.title === "QUIZ COMPETITION") {
    submissionButton.style.display = "none";
} else {
    submissionButton.style.display = "inline-block";
}

competitionModal.classList.add("active");

    });

});

// Close modal using close button
closeModal.addEventListener("click", () => {
    competitionModal.classList.remove("active");
});

// Close modal by clicking outside the window
competitionModal.addEventListener("click", (event) => {

    if (event.target === competitionModal) {
        competitionModal.classList.remove("active");
    }

});

// Close modal using Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        competitionModal.classList.remove("active");
    }

});
