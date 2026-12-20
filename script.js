/* Static HTML is fully usable without scripts. Only enhance layout and motion after load. */
(() => {
  document.documentElement.classList.add("js");
  const nav = document.querySelector("#navigation");
  const menu = document.querySelector(".menu-toggle");
  const narrow = matchMedia("(max-width: 900px)");
  function setMenu(open, restore = false) {
    menu.setAttribute("aria-expanded", String(open));
    nav.hidden = narrow.matches && !open;
    if (restore) menu.focus();
  }
  function syncNavigation() {
    menu.hidden = !narrow.matches;
    setMenu(false, narrow.matches && nav.contains(document.activeElement));
  }
  syncNavigation();
  narrow.addEventListener("change", syncNavigation);
  menu.addEventListener("click", () =>
    setMenu(menu.getAttribute("aria-expanded") !== "true"),
  );
  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !narrow.matches) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    // Take over the mobile fragment jump so native navigation cannot undo
    // the focus transfer after the menu (and its focused link) is hidden.
    event.preventDefault();
    setMenu(false);
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    const heading = target.querySelector("h2") || target;
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    target.scrollIntoView();
    heading.addEventListener(
      "blur",
      () => heading.removeAttribute("tabindex"),
      { once: true },
    );
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      narrow.matches &&
      menu.getAttribute("aria-expanded") === "true"
    )
      setMenu(false, true);
  });

  // Section links are anchors, not simulated application routes.
  if ("IntersectionObserver" in window) {
    const links = [...nav.querySelectorAll("a")];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          links.forEach((link) => {
            if (link.hash === "#" + entry.target.id)
              link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        }
      },
      { rootMargin: "-26% 0px -54% 0px" },
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((section) => observer.observe(section));
  }

  // Mailto has no backend; do not imply delivery or claim successful submission.
  const form = document.querySelector("[data-contact]");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(
      "Project enquiry from " + data.get("name"),
    );
    const body = encodeURIComponent(
      "Name: " +
        data.get("name") +
        "\nEmail: " +
        data.get("email") +
        "\n\n" +
        data.get("message"),
    );
    form.querySelector(".form-note").textContent =
      "Your email app should open. Review and send the draft there.";
    location.href =
      "mailto:hello@dexterpamplona.design?subject=" + subject + "&body=" + body;
  });

  // GSAP is vendored during the build. No library, no motion, no lost content.
  if (!window.gsap) return;
  const gsap = window.gsap;
  const card = document.querySelector("[data-card]");
  const swing = document.querySelector("[data-swing]");
  const stageLight = document.querySelector(".stage-response");
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", (context) => {
    // A single short interaction couples the card swing and stage lighting.
    // Nothing moves on hover or load. Ignore repeat presses until it settles.
    swing.hidden = false;
    let swingTimeline;
    context.add("swingCard", () => {
      if (swingTimeline?.isActive()) return;
      swingTimeline = gsap
        .timeline()
        .to(card, { rotation: 5, duration: 0.3, ease: "power2.out" }, 0)
        .to(stageLight, { opacity: 0.8, duration: 0.32, ease: "power2.out" }, 0)
        .to(card, { rotation: -8, duration: 0.3, ease: "sine.inOut" }, 0.3)
        .to(
          card,
          {
            rotation: -5,
            duration: 0.3,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.6,
        )
        .to(
          stageLight,
          {
            opacity: 0,
            duration: 0.58,
            ease: "sine.inOut",
            clearProps: "opacity",
          },
          0.32,
        );
    });
    const move = () => context.swingCard();
    swing.addEventListener("click", move);
    // Observe the logo strip itself, so the motion plays when its marks enter view.
    // The skills sequence presents each technology group in reading order.
    // Keep headings, text and logos visible without JS, and animate only the marks.
    // Context registration captures tweens created asynchronously by the observer.
    context.add("reveal", (entry) => {
      gsap.timeline().fromTo(
        entry.target.querySelectorAll(".tech-mark"),
        { y: 12, scale: 0.86 },
        {
          y: 0,
          scale: 1,
          duration: 0.68,
          stagger: 0.085,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    });
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                observer.unobserve(entry.target);
                context.reveal(entry);
              });
            },
            { threshold: 0.2 },
          )
        : null;
    document
      .querySelectorAll(".tech-list")
      .forEach((element) => observer?.observe(element));
    return () => {
      observer?.disconnect();
      if (document.activeElement === swing)
        document
          .querySelector(".hero .button.primary")
          .focus({ preventScroll: true });
      swing.hidden = true;
      swing.removeEventListener("click", move);
      swingTimeline?.kill();
      gsap.killTweensOf([card, stageLight]);
      gsap.set(stageLight, { clearProps: "opacity" });
      gsap.set([card, ...document.querySelectorAll(".tech-mark")], {
        clearProps: "transform",
      });
    };
  });
  addEventListener("pagehide", (event) => {
    if (!event.persisted) media.revert();
  });
})();
