(() => {
  "use strict";

  const mqDesktop = window.matchMedia("(min-width: 1200px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const initDrawer = () => {
    const button = document.querySelector(".js-hamburger");
    const nav = document.querySelector(".js-global-nav");
    if (!button || !nav) return;

    const setOpen = (open) => {
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("is-drawer-open", open);
    };

    button.addEventListener("click", () => {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        button.focus();
      }
    });

    mqDesktop.addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  };

  const initHero = () => {
    const hero = document.querySelector(".js-hero");
    if (!hero) return;

    const slides = [...hero.querySelectorAll(".js-hero-slide")];
    const dotsWrap = hero.querySelector(".js-hero-dots");
    if (slides.length < 2 || !dotsWrap) return;

    const INTERVAL = 6000;
    let current = 0;
    let timer = null;

    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero__dot";
      dot.setAttribute("aria-label", `${i + 1}枚目のスライドを表示`);
      dot.addEventListener("click", () => {
        goTo(i);
        restart();
      });
      dotsWrap.appendChild(dot);
      return dot;
    });

    const goTo = (index) => {
      slides[current].classList.remove("is-active");
      dots[current].removeAttribute("aria-current");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("is-active");
      dots[current].setAttribute("aria-current", "true");
    };

    const start = () => {
      if (reduceMotion.matches) return;
      timer = window.setInterval(() => goTo(current + 1), INTERVAL);
    };
    const stop = () => window.clearInterval(timer);
    const restart = () => {
      stop();
      start();
    };

    goTo(0);
    start();

    document.addEventListener("visibilitychange", () => {
      document.hidden ? stop() : restart();
    });
  };

  const initFloatingEntry = () => {
    const button = document.querySelector(".js-floating-entry");
    if (!button) return;

    const target =
      document.querySelector(".js-hero") || document.querySelector(".page-header");
    const footer = document.querySelector(".footer");

    let pastTarget = false;
    let footerVisible = false;
    const update = () =>
      button.classList.toggle("is-visible", pastTarget && !footerVisible);

    new IntersectionObserver(([entry]) => {
      pastTarget = !entry.isIntersecting;
      update();
    }).observe(target);

    if (footer) {
      new IntersectionObserver(([entry]) => {
        footerVisible = entry.isIntersecting;
        update();
      }).observe(footer);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    initDrawer();
    initHero();
    initFloatingEntry();
  });
})();
