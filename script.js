let count = 10;

const captions = [
"The beginning of countless memories, laughs, and moments that made my life brighter. 🤍",

"Every moment spent with you feels like home, no matter where we are. ✨",

"My beautiful Chulbul, always shining brighter than the stars around her. 💙",

"Strong, kind, and beautiful — qualities that make you truly special. 🌸",

"A queen without a crown, carrying grace wherever she goes. 👑",

"The bubbly girl who can turn an ordinary day into a memorable one. 😆",

"Tom and Jerry, chaos and comfort, laughter and love — that's us. 💛",

"No matter where life takes us, these memories will always travel with me. 🚗🤍",

"Different paths, different cities, but one friendship that distance could never change. 🌍"
];

let current = 0;

const timer = setInterval(() => {
    count--;
    document.getElementById("countdown").innerText = count;

    if (count <= 0) {
        clearInterval(timer);

        document.getElementById("countdownScreen").classList.remove("active");
        document.getElementById("birthdayScreen").classList.add("active");
    }
}, 1000);

function openGift() {
    document.getElementById("birthdayScreen").classList.remove("active");
    document.getElementById("galleryScreen").classList.add("active");
    updatePhoto();
}

function updatePhoto() {
    document.getElementById("photo").src =
        "images/photo" + (current + 1) + ".jpg";

    document.getElementById("caption").innerText =
        captions[current];

    document.getElementById("memoryCount").innerText =
        "Memory " + (current + 1) + " of 9";
}

function nextPhoto() {
    if (current < 8) {
        current++;
        updatePhoto();
    }

    if (current === 8) {
        document.querySelector(
            "button[onclick='showLetter()']"
        ).style.display = "inline-block";
    }
}

function prevPhoto() {
    if (current > 0) {
        current--;
        updatePhoto();
    }
}

function showLetter() {
    document.getElementById("galleryScreen").classList.remove("active");
    document.getElementById("letterScreen").classList.add("active");
}