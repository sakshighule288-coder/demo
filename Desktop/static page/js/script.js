// ===============================
// Sticky Navbar
// ===============================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.classList.add("shadow");

    } else {

        navbar.classList.remove("shadow");

    }

});

// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ===============================
// Booking Form Validation
// ===============================

const form = document.querySelector("#booking form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = form.querySelector('input[type="text"]').value.trim();
    const email = form.querySelector('input[type="email"]').value.trim();
    const phone = form.querySelector('input[type="tel"]').value.trim();

    if (name === "" || email === "" || phone === "") {

        alert("Please fill all required fields.");

        return;

    }

    alert("🎉 Booking Request Submitted Successfully!");

    form.reset();

});

// ===============================
// Explore Buttons
// ===============================

document.querySelectorAll(".btn-warning").forEach(btn => {

    btn.addEventListener("click", function () {

        console.log("Button Clicked");

    });

});

// ===============================
// Counter Animation
// ===============================

const counters = document.querySelectorAll(".bg-warning h1");

let started = false;

window.addEventListener("scroll", () => {

    const section = document.querySelector(".bg-warning");

    if (!section) return;

    if (!started && window.scrollY > section.offsetTop - 500) {

        counters.forEach(counter => {

            let target = parseInt(counter.innerText);

            let count = 0;

            let speed = target / 100;

            const update = () => {

                count += speed;

                if (count < target) {

                    counter.innerText = Math.floor(count) + "+";

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target + "+";

                }

            };

            update();

        });

        started = true;

    }

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "20px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#ffc107";
topBtn.style.color = "#000";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Welcome Message
// ===============================

window.addEventListener("load", () => {

    console.log("Welcome to TravelX!");

});

// ===============================
// Current Year in Footer (Optional)
// ===============================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML = footer.innerHTML.replace("2026", new Date().getFullYear());

}