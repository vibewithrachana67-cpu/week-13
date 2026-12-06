
/* WEEK 10: GREETING */
const userName = prompt("What is your name?");

const currentHour = new Date().getHours();
let greetingMessage;

if (currentHour < 12) {
    greetingMessage = "Good morning";
} else if (currentHour < 18) {
    greetingMessage = "Good afternoon";
} else {
    greetingMessage = "Good evening";
}

const greetingElement = document.querySelector("#greeting");

if (greetingElement) {
    greetingElement.textContent =
        `${greetingMessage}${userName ? ", " + userName : ""}! Welcome to my portfolio.`;
}

console.log(greetingMessage);


/* WEEK 10: AGE CALCULATION */
const birthYearInput = prompt("What year were you born?");

if (birthYearInput !== null && birthYearInput.trim() !== "") {
    const birthYear = Number(birthYearInput);

    if (
        Number.isFinite(birthYear) &&
        birthYear > 1900 &&
        birthYear <= new Date().getFullYear()
    ) {
        const age = new Date().getFullYear() - birthYear;
        const daysLived = age * 365;

        console.log("Your age is approximately " + age + " years.");
        console.log("You have lived approximately " + daysLived + " days.");

        if (age >= 18) {
            console.log("You are an adult.");
        } else {
            console.log("You are a minor.");
        }
    } else {
        console.log("Please enter a valid birth year.");
    }
}


/* WEEK 11: DARK MODE */
const themeButton = document.querySelector("#theme-button");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "Light Mode";
        } else {
            themeButton.textContent = "Dark Mode";
        }
    });
}


/* WEEK 12: HOBBY ARRAY AND FOR LOOP */
const hobbies = [
    "Fashion and Styling",
    "Reading Books",
    "Listening to Music",
    "Traveling",
    "Photography",
    "Learning Web Development",
    "Exploring Art and Design"
];

const hobbyList = document.querySelector("#hobby-list");

if (hobbyList) {
    const list = document.createElement("ul");

    for (let i = 0; i < hobbies.length; i++) {
        const item = document.createElement("li");
        item.textContent = hobbies[i];

        list.appendChild(item);

        console.log("Hobby " + (i + 1) + ": " + hobbies[i]);
    }

    hobbyList.appendChild(list);
}


/* WEEK 13: SYNCHRONIZED IMAGE GALLERY */
const images = [
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900"
];

const galleryDescriptions = [
    "Timeless Fashion – Beauty in simplicity.",
    "Fashion Inspiration – Confidence is always in style.",
    "Personal Style – Express yourself with elegance.",
    "Classic Elegance – Trends fade, style remains."
];

let currentIndex = 0;

const galleryImage = document.querySelector("#gallery-img");
const galleryDescription = document.querySelector("#gallery-description");
const galleryCounter = document.querySelector("#gallery-counter");
const nextPhotoButton = document.querySelector("#next-photo");

function updateGallery() {
    if (galleryImage && galleryDescription && galleryCounter) {
        galleryImage.src = images[currentIndex];
        galleryDescription.textContent =
            galleryDescriptions[currentIndex];

        galleryCounter.textContent =
            "Photo " + (currentIndex + 1) + " of " + images.length;
    }
}

if (nextPhotoButton) {
    nextPhotoButton.addEventListener("click", function () {
        currentIndex++;

        if (currentIndex >= images.length) {
            currentIndex = 0;
        }

        updateGallery();
    });
}

updateGallery();


/* WEEK 12: GUESTBOOK */
const guestbookForm = document.querySelector("#guestbook-form");
const guestbookMessages = document.querySelector("#guestbook-messages");

if (guestbookForm && guestbookMessages) {
    guestbookForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const visitorName =
            document.querySelector("#visitor-name").value.trim();

        const visitorMessage =
            document.querySelector("#visitor-message").value.trim();

        if (visitorName !== "" && visitorMessage !== "") {
            const entry = document.createElement("div");
            entry.classList.add("guestbook-entry");

            const nameElement = document.createElement("h3");
            nameElement.textContent = visitorName;

            const messageElement = document.createElement("p");
            messageElement.textContent = visitorMessage;

            entry.appendChild(nameElement);
            entry.appendChild(messageElement);

            guestbookMessages.appendChild(entry);

            guestbookForm.reset();
        }
    });
}
