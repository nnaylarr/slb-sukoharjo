console.log("JavaScript berhasil dijalankan!");
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
    menu.classList.toggle("active");
});
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

setInterval(showSlide, 4000);
