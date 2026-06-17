const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

showSlide(current);

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        current = index;
        showSlide(current);

    });

});

setInterval(() => {

    current++;

    if (current >= slides.length) {
        current = 0;
    }

    showSlide(current);

}, 3000);

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = Number(counter.dataset.target);
    let count = 0;

    const updateCounter = () => {

        const increment = target / 100;

        if (count < target) {

            count += increment;

            counter.textContent =
                Math.ceil(count).toLocaleString();

            requestAnimationFrame(updateCounter);

        } else {

            counter.textContent =
                target.toLocaleString();

        }

    };

    updateCounter();

});