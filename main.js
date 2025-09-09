const slider = document.querySelector('.slider');
const sliderContainer = document.querySelector('.slider__container');

const slidesAmount = 21;
const slidesToShow = 5;
const slidesToScroll = 5;

initTemplate();

const sliderItems = document.querySelectorAll('.slider__items');
const slideWidth = sliderItems[0].getBoundingClientRect().width;
const slideHeight = sliderItems[0].getBoundingClientRect().height;

const buttonPrev = document.querySelector('.button__prev');
const buttonNext = document.querySelector('.button__next');

sliderInit();

let scrolled = 0;
let position = 0;
let scrolledToEnd = false;
let scrolledToBeggining = true;

const pixelsToScroll = slidesToScroll * slideWidth;
const scrolledLimit = Math.ceil((slidesAmount - slidesToShow) / slidesToScroll);
const lastScroll = Math.floor((slidesAmount - slidesToShow) / slidesToScroll);
const slidesLeft = (slidesAmount - slidesToShow) % slidesToScroll;

document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' && scrolled < scrolledLimit) {
        transitionNext();
    } else if (event.key === 'ArrowLeft' && scrolled > 0) {
        transitionPrev();
    }
});

function checkIfEndNext() {
    if (slidesLeft > 0 && lastScroll === scrolled && scrolledToBeggining) {
        scrolledToEnd = true;
        scrolledToBeggining = false;
        return slidesLeft * slideWidth;
    }
}

function checkIfEndPrev() {
    if (slidesLeft > 0 && scrolled === 1 && scrolledToEnd) {
        scrolledToEnd = false;
        scrolledToBeggining = true;
        return slidesLeft * slideWidth;
    }
}

function transitionNext() {
    position -= (checkIfEndNext() || pixelsToScroll);
    sliderContainer.style.transform = `translateX(${position}px)`;
    scrolled++;
    checkBtn();
}

function transitionPrev() {
    position += (checkIfEndPrev() || pixelsToScroll);
    sliderContainer.style.transform = `translateX(${position}px)`;
    scrolled--;
    checkBtn();
}

buttonNext.onclick = () => transitionNext();
buttonPrev.onclick = () => transitionPrev();

function checkBtn() {
    buttonNext.style.pointerEvents = scrolled === scrolledLimit ? "none" : "";
    buttonNext.style.backgroundColor = scrolled === scrolledLimit ? "red" : "";

    buttonPrev.style.pointerEvents = scrolled !== 0 ? "" : "none";
    buttonPrev.style.backgroundColor = scrolled !== 0 ? "" : "red";
}

function initTemplate() {
    for (let i = 0; i < slidesAmount; i++) {
        sliderContainer.innerHTML += `<div class="slider__items">${i + 1}</div>`;
    }
}

function sliderInit() {
    sliderContainer.style.width = slideWidth * sliderItems.length + 'px';
    slider.style.width = slideWidth * slidesToShow + 'px';
    slider.style.height = slideHeight + 'px';
}
