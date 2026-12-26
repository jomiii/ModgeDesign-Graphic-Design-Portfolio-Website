/* ==========================================================================
   EPITOME PORTFOLIO — main.js
   Vanilla JS only. Modules:
     1. Header scroll state
     2. Mobile nav toggle
     3. Scroll-spy
     4. Reveal on scroll (IntersectionObserver)
     5. Selected works lightbox
     6. Testimonial slider
     7. Back-to-top
     8. Footer year
   ========================================================================== */
(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------- 1. Header scroll state ---------------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle("is-scrolled", y > 60);
    }
    if (toTop) {
      toTop.classList.toggle("is-visible", y > 500);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- 2. Mobile nav toggle ---------------- */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");
  var navLinks = nav ? nav.querySelectorAll(".nav__link") : [];

  function closeNav() {
    if (!nav) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  /* ---------------- 3. Scroll-spy ---------------- */
  var sections = [];
  document.querySelectorAll("main section[id]").forEach(function (sec) {
    sections.push(sec);
  });

  function setActive(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (sec) {
      spy.observe(sec);
    });
  }

  /* ---------------- 4. Reveal on scroll ---------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------------- 5. Project modal ---------------- */
  // TODO: edit descriptions, links and image lists per project.
  var PROJECTS = {
    "modgedesign-logo": {
      title: "ModgeDesign Logo",
      category: "Logo Design",
      desc: "A full visual identity for an urban property brand — logo, colour system, signage and print collateral built around a bold, architectural grid.",
      link: "https://www.behance.net/gallery/227209019/Modge-Design-Logo-by-Modge-Design",
      images: [
        { src: "assets/images/md1.jpg", alt: "ModgeDesign logo design" },
        { src: "assets/images/md2.jpg", alt: "ModgeDesign logo variants" },
        { src: "assets/images/md3.jpg", alt: "ModgeDesign logo in context" },
      ]
    },
    "BroLine-logo": {
      title: "BroLine Logo",
      category: "Logo Design",
      desc: "A warm, editorial e-commerce experience for a handcrafted furniture studio, focused on rich imagery and a calm, minimal shopping flow.",
      link: "#",
      images: [
        { src: "assets/images/bl1.jpg", alt: "BroLine logo design" },
        { src: "assets/images/bl2.jpg", alt: "BroLine logo variants" }
      ]
    },
    "mn-logo": {
      title: "Mahihinang Nilalang Logo Design",
      category: "Logo Design",
      desc: "A fast, responsive front-end build for a vintage camera shop, with a custom gallery, filtering and a streamlined checkout.",
      link: "#",
      images: [
        { src: "assets/images/mn1.jpg", alt: "Mahihinang Nilalang logo design" },
        { src: "assets/images/mn2.png", alt: "Mahihinang Nilalang logo variants" },
        { src: "assets/images/mn-front-back-tshirtmockup.png", alt: "Mahihinang Nilalang logo variants" }
      ]
    },
    "sadnesskills": {
      title: "Sadnesskills Brutalism Art",
      category: "Creative Design",
      desc: "Sadness Kills Brutalism Creative Design by Modge Design",
      link: "https://www.behance.net/gallery/222302819/Sadness-Kills-Brutalism-Creative-Design-by-Modge-Design",
      images: [
        { src: "assets/images/sadnesskills.jpg", alt: "Sadnesskills" },
      ]
    },
    "auro-igs": {
      title: "Social Media Stories Designs",
      category: "Social Media Design",
      desc: "This project was created as part of a design application and is intended for portfolio purposes only.",
      link: "https://www.behance.net/gallery/257897439/Social-Media-Post-Designs",
      images: [
        { src: "assets/images/IGS1.png", alt: "Auro IGS social media design" },
        { src: "assets/images/IGS2.png", alt: "Auro IGS social media design" },
        { src: "assets/images/IGS3.png", alt: "Auro IGS social media design" },
        { src: "assets/images/IGS4.png", alt: "Auro IGS social media design" },
        { src: "assets/images/IGS5.png", alt: "Auro IGS social media design" },
      ]
    },
    "SMP": {
      title: "Social Media Post Design",
      category: "Static Post Design",
      desc: "A collection of social media post designs for various platforms.",
      link: "#",
      images: [
        { src: "assets/images/S2.png", alt: "Social media post design" },
        { src: "assets/images/S4.png", alt: "Social media post design" },
        { src: "assets/images/S5.png", alt: "Social media post design" }
      ]
    },
    "SMP2": {
      title: "Social Media Post Design",
      category: "Static Post Design",
      desc: "A collection of social media post designs for various platforms.",
      link: "#",
      images: [
        { src: "assets/images/POST 2.png", alt: "Social media post design" },
        { src: "assets/images/POST 1.png", alt: "Social media post design" },
        { src: "assets/images/POST 4.png", alt: "Social media post design" }
      ]
    },
    "PC": {
      title: "Perspective Creation Logo Design",
      category: "Logo Design",
      desc: "A collection of social media post designs for various platforms.",
      link: "#",
      images: [
        { src: "assets/images/PC1.jpg", alt: "Social media post design" },
        { src: "assets/images/PC2.jpg", alt: "Social media post design" }
      ]
    },
    "out of breath": {
      title: "OUT OF BREATH",
      category: "Creative Poster Design",
      desc: "A creative poster design exploring the theme of breathlessness in space.",
      link: "https://www.behance.net/gallery/260360365/OUT-OF-BREATH",
      images: [
        { src: "assets/images/out of breath.png", alt: "OUT OF BREATH poster design" }
      ]
    },
    "amianan": {
      title: "Amianan Logo Design",
      category: "Logo Design",
      desc: "A creative poster design exploring the theme of breathlessness in space.",
      link: "https://www.behance.net/gallery/260489221/Amianan-Logo-by-ModgeDesign",
      images: [
        { src: "assets/images/amianan.jpg", alt: "Amianan logo design" }
      ]
    },
    "atd": {
      title: "Attendance Discord Logo Design",
      category: "Logo Design",
      desc: "A creative poster design exploring the theme of breathlessness in space.",
      link: "https://www.behance.net/gallery/260490603/Attendance-Discord-Server-Logo-Design?platform=direct",
      images: [
        { src: "assets/images/atd.png", alt: "Attendance Discord logo design" }
      ]
    },
    "carouselpost1": {
      title: "Carousel Post Design",
      category: "Carousel Post Design",
      desc: "A collection of carousel post designs for various platforms.",
      link: "https://www.behance.net/gallery/257917277/Carousel-Post-Design",
      images: [
        { src: "assets/images/1.png", alt: "Carousel post design" },
        { src: "assets/images/2.png", alt: "Carousel post design" },
        { src: "assets/images/3.png", alt: "Carousel post design" },
        { src: "assets/images/4.png", alt: "Carousel post design" },
        { src: "assets/images/5.png", alt: "Carousel post design" },

      ]
    },
    "pastriefy": {
      title: "Pastriefy Logo Design",
      category: "Logo Design",
      desc: "A logo design exploring the theme of Pastries and Internet Business.",
      link: "https://www.behance.net/gallery/260490603/Attendance-Discord-Server-Logo-Design?platform=direct",
      images: [
        { src: "assets/images/pastriefy.jpg", alt: "Pastriefy logo design" },
        { src: "assets/images/pastriefy2.jpg", alt: "Pastriefy logo design" }
      ]
    },
    "carouselpost2": {
      title: "Carousel Post Design",
      category: "Carousel Post Design",
      desc: "A collection of carousel post designs for various platforms.",
      link: "https://www.behance.net/gallery/257917277/Carousel-Post-Design",
      images: [
        { src: "assets/images/c1.png", alt: "Carousel post design" },
        { src: "assets/images/c2.png", alt: "Carousel post design" },
        { src: "assets/images/c3.png", alt: "Carousel post design" },
        { src: "assets/images/c4.png", alt: "Carousel post design" },
        { src: "assets/images/c5.png", alt: "Carousel post design" },

      ]
    },
    "inked": {
      title: "Social Media Static Post",
      category: "Static Post Design",
      desc: "A collection of social media static post designs for various platforms.",
      link: "https://www.behance.net/jomroberto",
      images: [
        { src: "assets/images/i1.png", alt: "Inked static post design" },
        { src: "assets/images/i2.png", alt: "Inked static post design" },
        { src: "assets/images/i3.png", alt: "Inked static post design" },
        { src: "assets/images/i4.png", alt: "Inked static post design" },
        { src: "assets/images/i5.png", alt: "Inked static post design" },
      ]
    },
    "steph": {
      title: "Steph Curry Poster",
      category: "Creative Poster Design",
      desc: "A creative poster fan art design for Steph Curry.",
      link: "https://www.behance.net/gallery/222302673/Steph-Curry-MVP-Creative-Design-by-Modge-Design",
      images: [
        { src: "assets/images/curry poster.jpg", alt: "Steph Curry poster design" },
      ]
    },
    "perfumeshop": {
      title: "Perfume Shop Logo",
      category: "Logo Design",
      desc: "A logo design for a perfume shop.",
      link: "https://www.behance.net/gallery/257917277/Carousel-Post-Design",
      images: [
        { src: "assets/images/perfumeshop.jpg", alt: "Perfume Shop logo design" },
      ]
    }
  };

  var lightbox = document.getElementById("lightbox");
  var lightboxClose = document.getElementById("lightboxClose");
  var modalTrack = document.getElementById("modalTrack");
  var modalDots = document.getElementById("modalDots");
  var modalPrev = document.getElementById("modalPrev");
  var modalNext = document.getElementById("modalNext");
  var modalCategory = document.getElementById("modalCategory");
  var modalTitle = document.getElementById("modalTitle");
  var modalDesc = document.getElementById("modalDesc");
  var modalLink = document.getElementById("modalLink");
  var cards = document.querySelectorAll(".card");
  var lastFocused = null;
  var modalIndex = 0;
  var modalImages = [];

  function renderModalImage() {
    if (!modalImages.length) return;
    modalTrack.style.transform = "translateX(-" + modalIndex * 100 + "%)";
    Array.prototype.forEach.call(modalDots.children, function (d, di) {
      var active = di === modalIndex;
      d.classList.toggle("is-active", active);
      d.setAttribute("aria-selected", String(active));
    });
  }

  function buildSlider(images) {
    modalTrack.innerHTML = "";
    modalDots.innerHTML = "";
    images.forEach(function (img, i) {
      var li = document.createElement("li");
      li.className = "modal__slide";
      var el = document.createElement("img");
      el.src = img.src;
      el.alt = img.alt || "";
      el.loading = "lazy";
      li.appendChild(el);
      modalTrack.appendChild(li);

      var dot = document.createElement("button");
      dot.className = "modal__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Go to image " + (i + 1));
      dot.addEventListener("click", function () {
        modalIndex = i;
        renderModalImage();
      });
      modalDots.appendChild(dot);
    });
    modalIndex = 0;
    renderModalImage();
    var multi = images.length > 1;
    modalPrev.hidden = !multi;
    modalNext.hidden = !multi;
    modalDots.hidden = !multi;
  }

  function openModal(id) {
    var data = PROJECTS[id];
    if (!lightbox || !data) return;
    lastFocused = document.activeElement;
    modalImages = data.images || [];
    modalCategory.textContent = data.category || "";
    modalTitle.textContent = data.title || "";
    modalDesc.textContent = data.desc || "";
    modalLink.href = data.link || "#";
    buildSlider(modalImages);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
    document.addEventListener("keydown", onModalKey);
  }

  function closeModal() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    modalTrack.style.transform = "";
    modalTrack.innerHTML = "";
    modalDots.innerHTML = "";
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onModalKey);
    if (lastFocused) lastFocused.focus();
  }

  function modalStep(dir) {
    if (!modalImages.length) return;
    modalIndex = (modalIndex + dir + modalImages.length) % modalImages.length;
    renderModalImage();
  }

  function onModalKey(e) {
    if (e.key === "Escape") {
      closeModal();
    } else if (e.key === "ArrowRight") {
      modalStep(1);
    } else if (e.key === "ArrowLeft") {
      modalStep(-1);
    } else if (e.key === "Tab") {
      // Focus trap within the modal
      var focusables = lightbox.querySelectorAll(
        'button:not([hidden]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  cards.forEach(function (card) {
    function activate() {
      openModal(card.getAttribute("data-project"));
    }
    card.addEventListener("click", activate);
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });

  if (modalPrev) modalPrev.addEventListener("click", function () { modalStep(-1); });
  if (modalNext) modalNext.addEventListener("click", function () { modalStep(1); });
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeModal();
    });
  }
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeModal);
  }

  /* ---------------- 6. Testimonial slider ---------------- */
  var slider = document.getElementById("testimonialSlider");
  if (slider) {
    var track = document.getElementById("sliderTrack");
    var dotsWrap = document.getElementById("sliderDots");
    var slides = track ? track.querySelectorAll(".slide") : [];
    var dots = [];
    var current = 0;
    var timer = null;
    var DELAY = 6000;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.className = "slider__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Go to testimonial " + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i);
        restart();
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    function goTo(i) {
      current = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (d, di) {
        var active = di === current;
        d.classList.toggle("is-active", active);
        d.setAttribute("aria-selected", String(active));
      });
    }

    function next() {
      goTo(current + 1);
    }
    function start() {
      if (prefersReducedMotion) return;
      stop();
      timer = window.setInterval(next, DELAY);
    }
    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }
    function restart() {
      stop();
      start();
    }

    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", start);

    // Keyboard arrows when slider area focused
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        next();
        restart();
      } else if (e.key === "ArrowLeft") {
        goTo(current - 1);
        restart();
      }
    });

    // Swipe support
    var touchStartX = null;
    slider.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].clientX;
        stop();
      },
      { passive: true }
    );
    slider.addEventListener(
      "touchend",
      function (e) {
        if (touchStartX === null) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 40) {
          if (dx < 0) next();
          else goTo(current - 1);
        }
        touchStartX = null;
        start();
      },
      { passive: true }
    );

    goTo(0);
    start();
  }

  /* ---------------- 7. Back-to-top ---------------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- 8. Footer year ---------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();