// sticky navbar
window.onscroll = function() {scrollFunction()};
window.onload = function() {document.getElementById("my-name").style.color = "transparent";};

function scrollFunction() {
  var myName = document.getElementById("my-name");
  var navbar = document.getElementById("navbar");
  // When the user scrolls down 80px from the top of the document, 
  // resize the navbar's padding and the name's font size
  if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
    navbar.style.padding = "1rem 1rem";
    myName.style.fontSize = "1.5rem";
    myName.style.color = "white";
  } else {
    navbar.style.padding = "2.5rem 1rem";
    myName.style.fontSize = "3.5rem";
    myName.style.color = "transparent";
  }
}

// navigation indicator
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll("nav #navbar-right a");
const navbar = document.querySelector("nav");

window.addEventListener('scroll', () => {
  let current  = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if(pageYOffset >= (sectionTop - sectionHeight / 3)){
      current = section.getAttribute('id');
    }
  });
  // console.log(current);

  navLi.forEach( a => {
    // console.log(a);
    a.classList.remove("active");
    if(a.classList.contains(current)){
      a.classList.add("active");
    }
  });

  if(current != "home"){
    navbar.style.background = "#FF8000";
  }else{
    navbar.style.background = "transparent";
  }
});

// Carousel
var slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) { // Next/previous controls
  showSlides(slideIndex += n);
}

document.getElementsByClassName("prev")[0].onclick = function() {
  plusSlides(-1);
}

document.getElementsByClassName("next")[0].onclick = function() {
  plusSlides(1);
}

document.getElementById("dot1").onclick = function() {
  currentSlide(1);
}

document.getElementById("dot2").onclick = function() {
  currentSlide(2);
}

document.getElementById("dot3").onclick = function() {
  currentSlide(3);
}


// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName("mySlides");
  var dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace("active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].classList.add("active");
}

// modal
const modal = document.querySelector('.modal');
const modalBtn = document.getElementById("modal-btn");
const closeBtn = document.getElementById("close");

modalBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
window.addEventListener('click', outsideClick);

function openModal() {
  modal.style.display = 'block';
}

function closeModal() {
  modal.style.display = 'none';
}

function outsideClick(e) {
  if (e.target == modal) {
    modal.style.display = 'none';
  }
}
