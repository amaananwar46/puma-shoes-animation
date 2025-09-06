const nextButton = document.getElementById("next");
const prevButton = document.getElementById("prev");
const backButton = document.getElementById("back");
const seemoreButtons = document.querySelectorAll(".seemore"); // Fixed: added . for class selector
const carousel = document.querySelector(".carousel");
const listHtml = document.querySelector(".carousel .list");

nextButton.onclick = function() {
  showSlider("next");
};

prevButton.onclick = function() {
  showSlider("prev");
};

let unAcceptClick;

const showSlider = (type) => {
  nextButton.style.pointerEvents = "none";
  prevButton.style.pointerEvents = "none";

  carousel.classList.remove("prev", "next"); // Fixed: classlist → classList
  const items = document.querySelectorAll(".carousel .list .item"); // Fixed: added . and renamed to items
  
  if (type === "next") {
    listHtml.appendChild(items[0]);
    carousel.classList.add("next");
  } else {
    const positionLast = items.length - 1; // Fixed: lenght → length
    listHtml.prepend(items[positionLast]);
    carousel.classList.add("prev"); // Fixed: classlist → classList
  }
  
  clearTimeout(unAcceptClick);
  unAcceptClick = setTimeout(() => {
    nextButton.style.pointerEvents = "auto";
    prevButton.style.pointerEvents = "auto";
  }, 2000);
}

seemoreButtons.forEach(button => {
  button.onclick = function() {
    carousel.classList.add('showDetail'); // Fixed: classlist → classList
  }
});

backButton.onclick = function() {
  carousel.classList.remove('showDetail'); // Fixed: showDetails → showDetail (consistent naming)
}

