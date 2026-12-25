import { viewportQueries } from "@/styles/viewportBreakpoints.mjs";
// Check the persistent action rail markup and its browser interaction.
// @vitest-environment node
import { expect, it, vi } from "vitest";
import { getByRole } from "@testing-library/dom";
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";
import { transpile } from "typescript";
import { site } from "@/content/site";
import { render } from "@tests/helpers/render";
import ActionRail from "@/components/site-shell/action-rail/ActionRail.astro";

const script = readFileSync(
  new URL("./actionRail.ts", import.meta.url),
  "utf8",
);

it("renders labeled phone, collapse, and return actions", async () => {
  const body = await render(ActionRail, {
    actionRail: {
      ...site.actionRails,
      buttons: {
        call: { enabled: true, visibleOn: "mobile, tablet, desktop" },
        chat: { enabled: true, visibleOn: "mobile, tablet, desktop" },
      },
    },
  });
  const rail = body.querySelector<HTMLElement>("#quick-actions");

  expect(rail).not.toBeNull();
  expect(body.querySelector("nav[data-action-rail-host]")).not.toHaveAttribute(
    "hidden",
  );
  const call = getByRole(body, "link", { name: "Позвонить нам" });
  expect(call).toHaveClass("action-rail-button-call");
  expect(call).toHaveAttribute(
    "href",
    `tel:${site.company.contacts.phone.replace(/\s/g, "")}`,
  );
  const collapse = getByRole(body, "button", {
    name: "Свернуть панель действий",
  });
  expect(collapse).toHaveClass("action-rail-button-collapse");
  expect(collapse).toHaveAttribute("data-tooltip", "Свернуть меню");
  expect(getByRole(body, "button", { name: "Вернуться наверх" })).toHaveClass(
    "action-rail-button-top",
  );
  expect(body.querySelectorAll('i[aria-hidden="true"]')).toHaveLength(3);
  expect(body.querySelector("[data-action-rail-top] svg")).toBeInTheDocument();
  const lowerStack = body.querySelector(".action-rail-lower-stack");
  expect(lowerStack).not.toBeNull();
  expect(lowerStack?.children[0]).toHaveAttribute("data-action-rail-top");
  expect(lowerStack?.children[1]).toHaveClass("action-rail-chat-fixed");
});

it("renders chat outside the rail host from its button configuration", async () => {
  const body = await render(ActionRail, {
    actionRail: {
      ...site.actionRails,
      buttons: {
        call: { enabled: true, visibleOn: "desktop" },
        chat: { enabled: true, visibleOn: "mobile,desktop" },
      },
    },
  });
  const chat = body.querySelector<HTMLElement>("[data-action-rail-chat]");

  expect(chat).not.toBeNull();
  expect(chat?.closest("[data-action-rail-host]")).toBeNull();
  expect(chat?.closest(".action-rail-lower-stack")).not.toBeNull();
  expect(chat).toHaveAttribute("data-visible-on", "mobile desktop");
  expect(body.querySelector("[data-action-rail-collapse]")).not.toBeNull();
});

it("keeps rail visible across collapse and focus", async () => {
  if (!script) {
    throw new Error("Action rail script was not found");
  }
  const body = await render(ActionRail, {
    actionRail: {
      ...site.actionRails,
      buttons: {
        call: { enabled: true, visibleOn: "mobile, tablet, desktop" },
      },
    },
  });
  const dom = new JSDOM(body.innerHTML, {
    url: "https://site.example/",
    runScripts: "outside-only",
  });
  const { document } = dom.window;
  const host = document.querySelector<HTMLElement>("[data-action-rail-host]")!;
  const header = document.createElement("header");
  header.dataset.autoHideHeader = "";
  header.dataset.hidden = "false";
  document.body.append(header);
  const actionGroup =
    document.querySelector<HTMLElement>(".action-rail-group")!;
  const collapse = document.querySelector<HTMLButtonElement>(
    "[data-action-rail-collapse]",
  )!;
  const restore = document.querySelector<HTMLButtonElement>(
    "[data-action-rail-restore]",
  )!;
  const scrollTop = document.querySelector<HTMLButtonElement>(
    "[data-action-rail-top]",
  )!;
  const setScrollY = (value: number) => {
    Object.defineProperty(dom.window, "scrollY", {
      configurable: true,
      writable: true,
      value,
    });
  };
  setScrollY(0);
  const viewport = { matches: true, addEventListener: vi.fn() };
  Object.defineProperty(dom.window, "matchMedia", {
    value: () => viewport,
  });
  dom.window.scrollTo = vi.fn();
  dom.window.eval(
    transpile(
      script.replace(
        /import \{ viewportQueries \} from [^;]+;/,
        `const viewportQueries = ${JSON.stringify(viewportQueries)};`,
      ),
      { target: 9 },
    ),
  );

  expect(host.hidden).toBe(false);
  expect(host.inert).toBe(true);
  expect(host.dataset.headerHidden).toBe("false");
  expect(host.style.getPropertyValue("--action-rail-header-offset")).toBe(
    "var(--site-header-clearance, 5rem)",
  );
  header.dataset.hidden = "true";
  header.dispatchEvent(new dom.window.Event("transitionend"));
  expect(host.inert).toBe(true);
  expect(host.dataset.atTop).toBe("true");
  setScrollY(100);
  dom.window.dispatchEvent(new dom.window.Event("scroll"));
  expect(host.inert).toBe(false);
  expect(host.dataset.atTop).toBe("false");
  expect(host.dataset.headerHidden).toBe("true");
  expect(host.style.getPropertyValue("--action-rail-header-offset")).toBe(
    "0px",
  );
  header.dataset.hidden = "false";
  header.dispatchEvent(new dom.window.Event("transitionend"));
  expect(host.inert).toBe(false);
  expect(host.dataset.headerHidden).toBe("false");
  expect(document.querySelector("[data-action-rail-top]")).not.toHaveAttribute(
    "inert",
  );
  expect(host.style.getPropertyValue("--action-rail-header-offset")).toBe(
    "var(--site-header-clearance, 5rem)",
  );
  header.dataset.hidden = "true";
  header.dispatchEvent(new dom.window.Event("transitionend"));
  collapse.click();
  expect(host.dataset.collapsed).toBe("true");
  expect(actionGroup.inert).toBe(true);
  expect(scrollTop).not.toHaveAttribute("inert");
  expect(document.activeElement).toBe(restore);
  expect(restore).toHaveAttribute("aria-expanded", "true");

  dom.window.dispatchEvent(new dom.window.Event("scroll"));
  expect(host.hidden).toBe(false);
  expect(host.dataset.collapsed).toBe("true");

  restore.click();
  expect(actionGroup.inert).toBe(false);
  expect(document.activeElement).toBe(collapse);
  expect(collapse).toHaveAttribute("aria-expanded", "true");

  scrollTop.focus();
  scrollTop.click();
  expect(dom.window.scrollTo).toHaveBeenCalledWith({
    top: 0,
    behavior: "instant",
  });
  expect(host.hidden).toBe(false);
  dom.window.close();
});

it("shows the rail when a desktop header scrolls out of view", async () => {
  if (!script) {
    throw new Error("Action rail script was not found");
  }
  const body = await render(ActionRail, {
    actionRail: {
      ...site.actionRails,
      buttons: {
        call: { enabled: true, visibleOn: "mobile, tablet, desktop" },
      },
    },
  });
  const dom = new JSDOM(body.innerHTML, {
    url: "https://site.example/",
    runScripts: "outside-only",
  });
  const { document } = dom.window;
  const host = document.querySelector<HTMLElement>("[data-action-rail-host]")!;
  const header = document.createElement("header");
  header.dataset.autoHideHeader = "";
  header.dataset.hidden = "false";
  const setScrollY = (value: number) => {
    Object.defineProperty(dom.window, "scrollY", {
      configurable: true,
      writable: true,
      value,
    });
  };
  Object.defineProperty(header, "offsetHeight", { value: 80 });
  document.body.append(header);
  setScrollY(0);
  Object.defineProperty(dom.window, "matchMedia", {
    value: () => ({ matches: false, addEventListener: vi.fn() }),
  });
  dom.window.eval(
    transpile(
      script.replace(
        /import \{ viewportQueries \} from [^;]+;/,
        `const viewportQueries = ${JSON.stringify(viewportQueries)};`,
      ),
      { target: 9 },
    ),
  );

  expect(host.inert).toBe(true);
  setScrollY(100);
  dom.window.dispatchEvent(new dom.window.Event("scroll"));
  expect(host.inert).toBe(false);
  expect(host.dataset.headerHidden).toBe("true");
  setScrollY(40);
  dom.window.dispatchEvent(new dom.window.Event("scroll"));
  expect(host.inert).toBe(false);
  expect(host.dataset.atTop).toBe("false");
  expect(host.dataset.headerHidden).toBe("false");
  setScrollY(0);
  dom.window.dispatchEvent(new dom.window.Event("scroll"));
  expect(host.inert).toBe(true);
  expect(host.dataset.headerHidden).toBe("false");
  dom.window.close();
});

it("omits disabled controls from markup, Tab order, and accessibility tree", async () => {
  const body = await render(ActionRail, {
    actionRail: {
      ...site.actionRails,
      buttons: {
        call: { enabled: false, visibleOn: "desktop" },
        chat: { enabled: false, visibleOn: "desktop" },
      },
    },
  });
  expect(body.querySelector(".action-rail-button-call")).toBeNull();
  expect(body.querySelector("[data-action-rail-collapse]")).toBeNull();
  expect(body.querySelector("[data-action-rail-restore]")).toBeNull();
  expect(body.querySelector("[data-action-rail-top]")).not.toBeNull();
  expect(body.querySelector("[data-action-rail-chat]")).toBeNull();
  expect(body.querySelectorAll("a, button")).toHaveLength(1);
  expect(body.querySelector(".action-rail-lower-stack")?.children).toHaveLength(
    1,
  );
});

it("does not show collapse controls for a chat-only rail", async () => {
  const body = await render(ActionRail, {
    actionRail: {
      ...site.actionRails,
      buttons: {
        call: { enabled: false, visibleOn: "desktop" },
        chat: { enabled: true, visibleOn: "desktop" },
      },
    },
  });

  expect(body.querySelector("[data-action-rail-chat]")).not.toBeNull();
  expect(body.querySelector("[data-action-rail-collapse]")).toBeNull();
  expect(body.querySelector("[data-action-rail-restore]")).toBeNull();
});
