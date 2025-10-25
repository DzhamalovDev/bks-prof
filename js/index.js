// Fixed header on scroll
const fixedHeader = document.querySelector(".header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    fixedHeader.classList.add("scrolled");
  } else {
    fixedHeader.classList.remove("scrolled");
  }
});

//Слайдер новостей
const swiper = new Swiper(".news__swiper", {
  direction: "horizontal",
  slidesPerView: 1,
  spaceBetween: 20,
  loop: false,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
    1400: {
      slidesPerView: 4,
    },
  },
});

document.getElementById("y").textContent = new Date().getFullYear();
for (const f of document.querySelectorAll("form")) {
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Спасибо! Мы свяжемся с вами.");
  });
}
// плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const hash = a.getAttribute("href");
    const id = hash && hash.length > 1 ? hash.slice(1) : "";
    if (!id) return; // ignore empty "#"
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  })
);

// анимации при скролле

// Инициализация
gsap.registerPlugin(ScrollTrigger);

// Hero title
gsap.from(".hero__title, .muted", {
  y: 80,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  delay: 0.2,
});

// Section titles
gsap.utils.toArray(".section h2").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
  });
});

// Cards and advantages
gsap.utils.toArray(".card, .adv, .val").forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
    },
    y: 40,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    delay: i * 0.1,
  });
});

// Tiles (catalog blocks)
gsap.utils.toArray(".tile").forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
    },
    scale: 0.95,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    delay: i * 0.05,
  });
});

// Swiper slides (news)
gsap.utils.toArray(".news__slide-wrapper").forEach((el, i) => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
    },
    opacity: 0,
    y: 30,
    duration: 0.6,
    ease: "power2.out",
    delay: i * 0.1,
  });
});



// слайдер партнеров
const partnersSwiper = new Swiper(".partners__slider", {
  slidesPerView: 2,
  spaceBetween: 30,
  loop: true,
  speed: 2000,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 4,
    },
    1024: {
      slidesPerView: 8,
    },
    1400: {
      slidesPerView: 6,
    },
  },
});

const burger = document.getElementById("burger");
const navLinks = document.querySelector(".nav__links");
const navSearch = document.querySelector(".navbar");
const overlay = document.getElementById("menuOverlay");

let tl = gsap.timeline({ paused: true });

tl.to(".nav__links", {
  x: 0,
  duration: 0.3,
  ease: "power3.out",
});

burger.addEventListener("click", () => {
  burger.classList.toggle("open");

  if (burger.classList.contains("open")) {
    document.body.classList.add("lock");
    overlay.classList.add("active");
    navLinks.classList.add("active");
    tl.play();
  } else {
    document.body.classList.remove("lock");
    overlay.classList.remove("active");
    navLinks.classList.remove("active");
    tl.reverse();
  }
});

overlay.addEventListener("click", () => {
  burger.classList.remove("open");
  navLinks.classList.remove("active");
  document.body.classList.remove("lock");
  overlay.classList.remove("active");
  tl.reverse();
});

      // Swiper для "Главных материалов"
      new Swiper('.news__swiper', {
        slidesPerView: 3,
        spaceBetween: 18,
        navigation: { nextEl: '.news__button-next', prevEl: '.news__button-prev' },
        breakpoints: { 1024:{slidesPerView:3}, 768:{slidesPerView:2}, 0:{slidesPerView:1} }
      });

