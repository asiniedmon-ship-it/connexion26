
/* =========================================================
   CONEXION'26 — WEBSITE INTERACTIONS
========================================================= */


/* ---------- 1. ELEMENT REFERENCES ---------- */

const enterButton = document.getElementById("enterButton");
const openingScreen = document.querySelector(".opening-screen");
const mainSite = document.getElementById("mainSite");
const portalTransition = document.getElementById("portalTransition");

const navbar = document.querySelector(".navbar");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

const competitionCards = document.querySelectorAll(".competition-card");
const competitionModal = document.getElementById("competitionModal");
const closeModalButton = document.getElementById("closeModal");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const registrationDeadline = document.getElementById("registrationDeadline");
const competitionDeadlineLabel = document.getElementById("competitionDeadlineLabel");
const competitionDeadline = document.getElementById("competitionDeadline");
const modalParticipation = document.getElementById("modalParticipation");
const modalMethod = document.getElementById("modalMethod");
const guidelinesContent = document.getElementById("guidelinesContent");
const submissionButton = document.getElementById("submissionButton");


/* ---------- 2. ENTER THE SYSTEM ---------- */

if (enterButton) {
    enterButton.addEventListener("click", () => {

        enterButton.disabled = true;

        if (portalTransition) {
            portalTransition.classList.add("active");
        }

        setTimeout(() => {

            if (openingScreen) {
                openingScreen.style.display = "none";
            }

            if (mainSite) {
                mainSite.classList.add("active");
            }

            document.body.style.overflow = "auto";

            if (portalTransition) {
                portalTransition.classList.remove("active");
            }

            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

        }, 950);

    });
}


/* ---------- 3. MATRIX DIGITAL RAIN ---------- */

const canvas = document.getElementById("matrixCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

let matrixColumns = [];
let matrixFontSize = 14;
let matrixAnimationFrame = null;

const matrixCharacters =
    "0 1";

function resizeMatrixCanvas() {

    if (!canvas || !ctx) return;

    const parent = canvas.parentElement;

    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;

    matrixFontSize = window.innerWidth < 600 ? 12 : 14;

    const columnCount = Math.ceil(canvas.width / matrixFontSize);

    matrixColumns = Array.from(
        { length: columnCount },
        () => Math.random() * -100
    );

}

function drawMatrix() {

    if (!canvas || !ctx) return;

    ctx.fillStyle = "rgba(2, 9, 20, 0.075)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${matrixFontSize}px monospace`;

    for (let i = 0; i < matrixColumns.length; i++) {

        const character = matrixCharacters.charAt(
            Math.floor(Math.random() * matrixCharacters.length)
        );

        const x = i * matrixFontSize;
        const y = matrixColumns[i] * matrixFontSize;

        ctx.fillStyle = Math.random() > 0.985
            ? "#a9ddff"
            : "#278bc7";

        ctx.fillText(character, x, y);

        if (
            y > canvas.height &&
            Math.random() > 0.975
        ) {
            matrixColumns[i] = 0;
        }

        matrixColumns[i] += 0.45;

    }

}

function startMatrixAnimation() {

    if (!canvas || !ctx) return;

    if (matrixAnimationFrame) {
        cancelAnimationFrame(matrixAnimationFrame);
    }

    let lastFrameTime = 0;
    const frameInterval = 65;

    function animate(timestamp) {

        if (timestamp - lastFrameTime >= frameInterval) {
            drawMatrix();
            lastFrameTime = timestamp;
        }

        matrixAnimationFrame = requestAnimationFrame(animate);

    }

    matrixAnimationFrame = requestAnimationFrame(animate);

}

if (canvas && ctx) {

    resizeMatrixCanvas();
    startMatrixAnimation();

    window.addEventListener("resize", resizeMatrixCanvas);

}


/* ---------- 4. COUNTDOWN ---------- */

const eventDate = new Date("January 22, 2027 13:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = eventDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
        return;
    }

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        const heading = document.querySelector(".countdown-heading");

        if (heading) {
            heading.textContent = "THE SYSTEM IS NOW ACTIVE";
        }

        return;

    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

}

updateCountdown();
setInterval(updateCountdown, 1000);


/* ---------- 5. MOBILE NAVIGATION ---------- */

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.textContent = isOpen ? "×" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";

        });

    });

}


/* ---------- 6. COMPETITION INFORMATION ---------- */

const competitions = [

    {
        title: "QUIZ COMPETITION",

        description:
            "Challenge your ICT knowledge and compete with talented students from across Sri Lanka.",

        competitionLabel: "ONLINE QUIZ DATE",
        competitionDate: "20 DECEMBER 2026",

        participation: "Teams of up to 5 members",
        method: "Two online quiz rounds",

        guidelines: [
            "The competition consists of two rounds.",
            "The preliminary online quiz will be held on 20 December 2026.",
            "Qualified teams will compete during the main event.",
            "Each round contains 30 multiple-choice questions.",
            "Each school may register only one team.",
            "Each team may contain a maximum of five members.",
            "The use of AI tools or external resources is not permitted.",
            "Violations of the competition rules may result in disqualification."
        ],

        submission: false

    },

    {
        title: "PRESENTATION",

        description:
            "Transform innovative ideas into powerful presentations and communicate your vision.",

        competitionLabel: "SUBMISSION DEADLINE",
        competitionDate: "31 DECEMBER 2026",

        participation: "Individual participation",
        method: "Online PowerPoint submission",

        guidelines: [
            "The presentation must explore the simulation hypothesis.",
            "Only PowerPoint (.ppt or .pptx) files are accepted.",
            "The presentation must contain a maximum of 10 slides.",
            "No separate pitch or speech is required.",
            "Participants should follow the official submission instructions."
        ],

        submission: true

    },

    {
        title: "VIDEOGRAPHY",

        description:
            "Tell compelling stories through moving visuals, creativity and technical skill.",

        competitionLabel: "SUBMISSION DEADLINE",
        competitionDate: "8 JANUARY 2027",

        participation: "Individual participation",
        method: "Online MP4 submission",

        guidelines: [
            "Theme: Reboot: A New Perspective of The World We Don't See.",
            "The video must use a 16:9 aspect ratio.",
            "Accepted format: MP4.",
            "Maximum file size: 50 MB.",
            "Use the filename format: AV_YourName_Videography.",
            "Participants should follow the official submission instructions."
        ],

        submission: true

    },

    {
        title: "POSTER DESIGNING",

        description:
            "Express bold ideas through visual communication and imaginative digital design.",

        competitionLabel: "SUBMISSION DEADLINE",
        competitionDate: "Please refer to the official competition guidelines.",

        participation: "Individual participation",
        method: "Online submission",

        guidelines: [
            "Create an original poster based on the official competition theme.",
            "Ensure that your design is clear, creative and visually effective.",
            "Follow the official submission instructions."
        ],

        submission: true

    },

    {
        title: "LOGO DESIGNING",

        description:
            "Create distinctive visual identities that communicate ideas through design.",

        competitionLabel: "SUBMISSION DEADLINE",
        competitionDate: "Please refer to the official competition guidelines.",

        participation: "Individual participation",
        method: "Online submission",

        guidelines: [
            "Create an original logo based on the official competition theme.",
            "Your design should communicate its concept effectively.",
            "Follow the official submission instructions."
        ],

        submission: true

    },

    {
        title: "ARTICLE WRITING",

        description:
            "Explore the world of technology through insightful research and creative writing.",

        competitionLabel: "SUBMISSION DEADLINE",
        competitionDate: "Please refer to the official competition guidelines.",

        participation: "Individual participation",
        method: "Online submission",

        guidelines: [
            "Write an original article based on the official competition theme.",
            "Ensure that your article is clear, informative and well structured.",
            "Follow the official submission instructions."
        ],

        submission: true

    }

];


/* ---------- 7. OPEN COMPETITION MODAL ---------- */

function openCompetitionModal(index) {

    const competition = competitions[index];

    if (!competition || !competitionModal) return;

    modalTitle.textContent = competition.title;
    modalDescription.textContent = competition.description;

    registrationDeadline.textContent = "14 DECEMBER 2026";

    competitionDeadlineLabel.textContent =
        competition.competitionLabel;

    competitionDeadline.textContent =
        competition.competitionDate;

    modalParticipation.textContent =
        competition.participation;

    modalMethod.textContent =
        competition.method;

    guidelinesContent.innerHTML = "";

    competition.guidelines.forEach(guideline => {

        const paragraph = document.createElement("p");

        paragraph.textContent = "• " + guideline;

        guidelinesContent.appendChild(paragraph);

    });

    if (competition.submission) {

        submissionButton.style.display = "inline-block";

    } else {

        submissionButton.style.display = "none";

    }

    competitionModal.classList.add("active");
    document.body.style.overflow = "hidden";

}


/* ---------- 8. COMPETITION CARD EVENTS ---------- */

competitionCards.forEach((card, index) => {

    const detailsButton = card.querySelector(".details-button");

    if (detailsButton) {

        detailsButton.addEventListener("click", () => {
            openCompetitionModal(index);
        });

    }

});


/* ---------- 9. CLOSE COMPETITION MODAL ---------- */

function closeCompetitionModal() {

    if (!competitionModal) return;

    competitionModal.classList.remove("active");

    document.body.style.overflow = "auto";

}

if (closeModalButton) {

    closeModalButton.addEventListener(
        "click",
        closeCompetitionModal
    );

}

if (competitionModal) {

    competitionModal.addEventListener("click", event => {

        if (event.target === competitionModal) {
            closeCompetitionModal();
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeCompetitionModal();

        if (navLinks && menuButton) {

            navLinks.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.textContent = "☰";

        }

    }

});


/* ---------- 10. INITIAL PAGE SETTINGS ---------- */

document.body.style.overflow = "hidden";

if (mainSite) {
    mainSite.classList.remove("active");
}

if (competitionModal) {
    competitionModal.classList.remove("active");
}

console.log("CONEXION'26 SYSTEM INITIALISED.");

