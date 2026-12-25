// Handle visibility, collapse state, focus, and scroll position for the rail.
import { viewportQueries } from "@/styles/viewportBreakpoints.mjs";
const host = document.querySelector<HTMLElement>("[data-action-rail-host]");
const header = document.querySelector<HTMLElement>("[data-auto-hide-header]");
const mobileViewport = window.matchMedia(viewportQueries.mobile);
const actionGroup = document.querySelector<HTMLElement>(
  "[data-action-rail] .action-rail-group",
);
const collapse = document.querySelector<HTMLButtonElement>(
  "[data-action-rail-collapse]",
);
const restore = document.querySelector<HTMLButtonElement>(
  "[data-action-rail-restore]",
);
const scrollTop = document.querySelector<HTMLButtonElement>(
  "[data-action-rail-top]",
);

if (host && actionGroup && scrollTop) {
  const updatePosition = () => {
    const atTop = window.scrollY === 0;
    const headerHidden = header
      ? mobileViewport.matches
        ? header.dataset.hidden === "true"
        : window.scrollY >= header.offsetHeight
      : true;
    host.dataset.atTop = String(atTop);
    host.dataset.headerHidden = String(headerHidden);
    host.inert = atTop;
    host.style.setProperty(
      "--action-rail-header-offset",
      headerHidden ? "0px" : "var(--site-header-clearance, 5rem)",
    );
  };

  const setCollapsed = (collapsed: boolean) => {
    host.dataset.collapsed = String(collapsed);
    actionGroup.inert = collapsed;
    collapse?.setAttribute("aria-expanded", String(!collapsed));
    restore?.setAttribute("aria-expanded", String(collapsed));
  };

  collapse?.addEventListener("click", () => {
    setCollapsed(true);
    restore?.focus();
  });
  restore?.addEventListener("click", () => {
    setCollapsed(false);
    collapse?.focus();
  });
  scrollTop.addEventListener("click", () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  });

  // Reset collapse when no upper action is available in the current mode.
  const updateActionVisibility = () => {
    const modes = actionGroup.dataset.visibleOn?.split(/\s+/) ?? [];
    const visible = (["mobile", "tablet", "desktop"] as const).some(
      (mode) =>
        modes.includes(mode) &&
        window.matchMedia(viewportQueries[mode]).matches,
    );
    if (!visible) {
      setCollapsed(false);
    }
  };
  for (const mode of ["mobile", "tablet", "desktop"] as const) {
    window
      .matchMedia(viewportQueries[mode])
      .addEventListener("change", updateActionVisibility);
  }
  updateActionVisibility();
  header?.addEventListener("transitionend", updatePosition);
  window.addEventListener("scroll", updatePosition, { passive: true });
  mobileViewport.addEventListener("change", updatePosition);
  if (header) {
    new MutationObserver(updatePosition).observe(header, {
      attributes: true,
      attributeFilter: ["data-hidden"],
    });
  }
  updatePosition();
}
