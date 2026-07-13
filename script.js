
// HERAMB ENTERPRISE
// script.js
// Sticky Header on Scroll
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Scroll To Top Button

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";
scrollBtn.className = "scroll-top";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {

  if (window.scrollY > 400) {
    scrollBtn.classList.add("show");
  } else {
    scrollBtn.classList.remove("show");
  }

});

scrollBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});

// Smooth Scroll for Anchor Links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {

      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });

    }

  });

});


// Current Year in Footer

const year = new Date().getFullYear();

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {
  footerText.innerHTML =
    `© ${year} Heramb Enterprise. All Rights Reserved.`;
}



// Download Brochure Message
const brochureBtn = document.querySelector(".brochure-btn");

if (brochureBtn) {

  brochureBtn.addEventListener("click", () => {

    console.log("Brochure Download Started");

  });

}

// =========================
// Gallery Lightbox
// =========================

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");
const closeBtn = document.querySelector(".close-btn");

if (galleryImages.length && lightbox && lightboxImg && closeBtn) {

  galleryImages.forEach(image => {

    image.addEventListener("click", () => {

      lightbox.classList.add("active");
      lightboxImg.src = image.src;
      lightboxImg.alt = image.alt;

    });

  });

  closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("active");

  });

  lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {
      lightbox.classList.remove("active");
    }

  });

}
// Console Message
console.log("Heramb Enterprise Website Loaded Successfully");