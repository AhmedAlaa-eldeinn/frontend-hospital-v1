let ct = 0;
const slides = document.querySelectorAll(".slide");
const slidees = document.querySelectorAll(".slidee");
const dots = document.querySelectorAll(".dot");

// function showSlide(index) {
//   slides.forEach((slide, i) => {
//     slide.classList.toggle("active", i === index);
//     dots[i].classList.toggle("active", i === index);
//   });
//   ct = index;
// }
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
  slidees.forEach((slidee, i) => {
    slidee.classList.toggle("active", i === index);
  });
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  ct = index;
}
function nextSlide() {
  if (ct < slides.length - 1) {
    ct++;
  } else {
    ct = 0;
  }
  showSlide(ct);
}
setInterval(nextSlide, 6000);
