let currentSlide = 0;
const sliderTrack = document.getElementById("sliderTrack");
const cardWidth = 387 + 20; 
const cardsPerPage = 3;
const leftBtn = document.querySelector(".arrow.left");
const rightBtn = document.querySelector(".arrow.right");

function slideRight() {
  if (currentSlide < 1) { 
    currentSlide++;
    updateSlider();
  }
}

function slideLeft() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlider();
  }
}

function updateSlider() {
  const offset = -(currentSlide * cardWidth * cardsPerPage);
  sliderTrack.style.transform = `translateX(${offset}px)`;

  
  if (currentSlide === 0) {
    leftBtn.classList.remove("active");
    leftBtn.classList.add("disabled");
  } else {
    leftBtn.classList.add("active");
    leftBtn.classList.remove("disabled");
  }

  if (currentSlide === 1) { 
    rightBtn.classList.remove("active");
    rightBtn.classList.add("disabled");
  } else {
    rightBtn.classList.add("active");
    rightBtn.classList.remove("disabled");
  }
}


updateSlider();
