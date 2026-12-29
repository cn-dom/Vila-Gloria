/* Accessible gallery, scroll reveals and persistent enquiry shortcut */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = document.querySelectorAll(
    ".intro-copy,.intro-photo,.feature,.section-heading,.gallery-tile,.experience-heading,.experience-card,.location-copy,.map-panel,.booking-inner>div,.booking-form,.faq-title,.faq-list,.footer-main>div"
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    if (index % 4 === 1) element.classList.add("reveal-right");
    else if (index % 4 === 3) element.classList.add("reveal-left");
    element.style.setProperty("--reveal-delay", (index % 3) * 90 + "ms");
  });

  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  const tiles = Array.from(document.querySelectorAll(".gallery-tile"));
  if (tiles.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "gallery-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Galerija fotografija");
    lightbox.innerHTML = `
      <button class="gallery-lightbox__close" type="button" aria-label="Zatvori galeriju">×</button>
      <button class="gallery-lightbox__nav gallery-lightbox__prev" type="button" aria-label="Prethodna fotografija">‹</button>
      <img class="gallery-lightbox__image" alt="">
      <button class="gallery-lightbox__nav gallery-lightbox__next" type="button" aria-label="Sljedeća fotografija">›</button>
      <div class="gallery-lightbox__caption" aria-live="polite"></div>`;
    document.body.appendChild(lightbox);
    const image = lightbox.querySelector("img");
    const caption = lightbox.querySelector(".gallery-lightbox__caption");
    const closeButton = lightbox.querySelector(".gallery-lightbox__close");
    let activeIndex = 0;
    let previousFocus = null;
    const getImageUrl = (tile) => {
      const background = getComputedStyle(tile).backgroundImage;
      const match = background.match(/url\(["']?(.*?)["']?\)/);
      return match ? match[1] : "";
    };
    const show = (index) => {
      activeIndex = (index + tiles.length) % tiles.length;
      const tile = tiles[activeIndex];
      image.src = getImageUrl(tile);
      image.alt = tile.getAttribute("aria-label") || "Fotografija Vile Gloria";
      const label = tile.querySelector("span");
      caption.textContent = (label?.textContent || "VILA GLORIA") + " · " + (activeIndex + 1) + " / " + tiles.length;
    };
    const open = (index) => {
      previousFocus = document.activeElement;
      show(index);
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      closeButton.focus();
    };
    const close = () => {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
      if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
    };
    const move = (step) => show(activeIndex + step);
    tiles.forEach((tile, index) => tile.addEventListener("click", () => open(index)));
    closeButton.addEventListener("click", close);
    lightbox.querySelector(".gallery-lightbox__prev").addEventListener("click", () => move(-1));
    lightbox.querySelector(".gallery-lightbox__next").addEventListener("click", () => move(1));
    lightbox.addEventListener("click", (event) => { if (event.target === lightbox) close(); });
    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus();
      }
    });
  }

  const enquiry = document.createElement("a");
  enquiry.className = "floating-enquiry";
  enquiry.href = "#booking";
  enquiry.setAttribute("aria-label", "Pošaljite upit za boravak u Vili Gloria");
  enquiry.innerHTML = 'Pošalji upit <span aria-hidden="true">↗</span>';
  document.body.appendChild(enquiry);
})();
