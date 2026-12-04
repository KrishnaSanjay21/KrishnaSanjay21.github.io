{
  const menuToggle = document.querySelector("#menuToggle");
  const siteNav = document.querySelector("#siteNav");

  if (menuToggle && siteNav) {
    const label = menuToggle.querySelector(".sr-only");

    const closeMenu = ({ returnFocus = false } = {}) => {
      menuToggle.setAttribute("aria-expanded", "false");
      label.textContent = "Open navigation";
      siteNav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      if (returnFocus) menuToggle.focus();
    };

    const openMenu = () => {
      menuToggle.setAttribute("aria-expanded", "true");
      label.textContent = "Close navigation";
      siteNav.classList.add("is-open");
      document.body.classList.add("menu-open");
    };

    menuToggle.addEventListener("click", () => {
      if (menuToggle.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu({ returnFocus: true });
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMenu();
    });

    // Highlight the nav link for the section in view (homepage only).
    const anchors = [...siteNav.querySelectorAll("a[href^='#']")];
    const sections = anchors
      .map((a) => document.querySelector(a.hash))
      .filter(Boolean);

    if (sections.length && "IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          anchors.forEach((a) => {
            if (a.hash === `#${visible.target.id}`) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        },
        { rootMargin: "-20% 0px -65%", threshold: [0, 0.2, 0.5] }
      );
      sections.forEach((section) => sectionObserver.observe(section));
    }
  }

  // Hide the connector after the last node on each wrapped row of a "Built with" flow.
  const flows = [...document.querySelectorAll(".cover-flow")];
  const markRowEnds = () => {
    flows.forEach((flow) => {
      const nodes = [...flow.children];
      nodes.forEach((node, i) => {
        const next = nodes[i + 1];
        node.classList.remove("eol");
        if (next && next.offsetTop > node.offsetTop) node.classList.add("eol");
      });
    });
  };
  if (flows.length) {
    markRowEnds();
    window.addEventListener("resize", markRowEnds);
    if (document.fonts) document.fonts.ready.then(markRowEnds);
  }
}
