// Bougie Home — reveal + smooth scroll + theme logging + SWIPER
(function(){
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal on scroll
  const targets = document.querySelectorAll(".reveal");
  if (!prefersReduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if (e.isIntersecting){
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold:0.12 });
    targets.forEach(t=>io.observe(t));
  } else {
    targets.forEach(t=>t.classList.add("is-in"));
  }

  // Smooth scroll
  document.addEventListener("click",(e)=>{
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const sel = a.getAttribute("href");
    if (!sel || sel === "#") return;
    const el = document.querySelector(sel);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start"
    });
  });

  // Theme bubble logging
  document.querySelectorAll(".theme-bubble").forEach(b=>{
    b.addEventListener("click",()=>{
      const t = b.textContent.trim() || "theme";
      console.log("Theme selected:", t);
    });
  });

  // SWIPER INIT
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof Swiper === "undefined") {
      console.error("Swiper library failed to load.");
      return;
    }
    new Swiper(".gallery-swiper", {
      loop: true,
      autoplay: { delay: 7000, disableOnInteraction: false },
      speed: 600,
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: 1,
      navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
      pagination: { el: ".swiper-pagination", clickable: true }
    });
  });

})();