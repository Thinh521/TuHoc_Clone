// Preload
const Preloader = document.querySelector('.preload');
window.addEventListener('load', function () {
    Preloader.classList.add('loaded');
    document.body.classList.add('loaded');
});

// Close preload
const PreloaderCLose = document.querySelector('.preload-close')
PreloaderCLose.onclick = () => {
    Preloader.classList.add("loaded");
}

//Header scroll
//Header back to top
const header = document.querySelector('.header-lower');
const backTopBtn = document.querySelector('.back-top--btn');

let lastScrollPos = 0;

// const hideHeader = function () {
//     const isScrollBottom = lastScrollPos < window.scrollY;
//     if (isScrollBottom) {
//         header.classList.add("hide");
//     } else {
//         header.classList.remove("hide");
//     }
//     lastScrollPos = window.scrollY; 
// }

window.addEventListener("scroll", function (){
    if (window.scrollY >= 100) {
        header.classList.add("active");
        backTopBtn.classList.add("active");
    } else {
        header.classList.remove("active");
        backTopBtn.classList.remove("active");
    }
})


// const heroSlider = document.querySelector('.news-stage');
// const heroSliderItems = document.querySelectorAll('.news-item');
// const heroSliderPrevBtn = document.querySelector('.news-next--btn');
// const heroSliderNextBtn = document.querySelector('.news-prev--btn');

// let currentSlidePos = 0;
// let lastActiveSliderItem = heroSliderItems[0];

// const updateSliderPos = function () {
//     lastActiveSliderItem.classList.remove("active");
//     heroSliderItems[currentSlidePos].classList.add("active");
//     lastActiveSliderItem = heroSliderItems[currentSlidePos];
// }

// const slideNext = function () {
//     if (currentSlidePos >= heroSliderItems.length - 1) {
//         currentSlidePos = 0;
//     } else {
//         currentSlidePos++;
//     }
//     updateSliderPos();
// }

// heroSliderNextBtn.addEventListener("click", slideNext);

// const slidePrev = function () {
//     if (currentSlidePos <= 0 ){
//         currentSlidePos = heroSliderItems.length - 1; 
//     } else {
//         currentSlidePos--;
//     }
//     updateSliderPos();
// }

// heroSliderPrevBtn.addEventListener("click", slidePrev);