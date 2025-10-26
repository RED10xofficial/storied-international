document.addEventListener("DOMContentLoaded", function () {
  const images = document.querySelectorAll(".carousel-image");
  const buttons = document.querySelectorAll(".carousel-button");
  const texts = document.querySelectorAll(".ml16");
  let currentIndex = 0;
  let intervalId;
  let activeAnimations = [];

  // Navigation scroll effect
  const headerMain = document.getElementById("home");
  const navScrolled = document.getElementById("nav-scrolled");

  window.addEventListener("scroll", function () {
    if (headerMain) {
      const headerHeight = headerMain.offsetHeight;
      if (window.scrollY > headerHeight) {
        navScrolled.classList.remove("-translate-y-full");
      } else {
        navScrolled.classList.add("-translate-y-full");
      }
    }
  });

  // Mobile Menu Logic
  const mobileMenuButtonMain = document.getElementById(
    "mobile-menu-button-main"
  );
  const mobileMenuMain = document.getElementById("mobile-menu-main");
  const mobileMenuButtonScrolled = document.getElementById(
    "mobile-menu-button-scrolled"
  );
  const mobileMenuScrolled = document.getElementById("mobile-menu-scrolled");
  const mobileMenuLinks = document.querySelectorAll(".mobile-menu-link");

  const toggleMenu = (menu) => {
    menu.classList.toggle("hidden");
  };

  mobileMenuButtonMain.addEventListener("click", () =>
    toggleMenu(mobileMenuMain)
  );
  mobileMenuButtonScrolled.addEventListener("click", () =>
    toggleMenu(mobileMenuScrolled)
  );

  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenuMain.classList.add("hidden");
      mobileMenuScrolled.classList.add("hidden");
    });
  });

  function initLightbox() {
    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");

    if (!lightbox || !lightboxImg || !lightboxClose) return;

    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const imgSrc = item.querySelector("img").src;
        lightboxImg.src = imgSrc;
        lightbox.classList.remove("hidden");
      });
    });

    const closeLightbox = () => {
      lightbox.classList.add("hidden");
    };

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  function showSlide(index) {
    // Pause all active animations
    activeAnimations.forEach((anim) => anim.pause());
    activeAnimations = [];
    images.forEach((img, index) => {
      img.classList.remove("active");
      img.style.opacity = 0;
    });
    buttons.forEach((button, buttonIndex) => {
      button.classList.toggle("active", buttonIndex === index);
    });
    texts.forEach((text) => {
      text.style.display = "none";
      text.style.opacity = 1;
    });

    images[index].classList.add("active");
    images[index].style.opacity = 1;
    texts[index].style.display = "block";

    applyAnimation(`.ml16:nth-of-type(${index + 1})`);
    currentIndex = index;
  }

  function nextSlide() {
    const nextIndex = (currentIndex + 1) % images.length;
    showSlide(nextIndex);
  }

  function startCarousel() {
    stopCarousel();
    intervalId = setInterval(nextSlide, 5000);
  }

  function stopCarousel() {
    clearInterval(intervalId);
  }

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      showSlide(index);
      stopCarousel();
      startCarousel();
    });
  });

  if (images.length > 0) {
    showSlide(0);
    startCarousel();
  }
  // initLightbox();
});
