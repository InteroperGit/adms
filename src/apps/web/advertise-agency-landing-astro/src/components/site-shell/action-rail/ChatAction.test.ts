// @vitest-environment node
import { expect, it } from "vitest";
import { getByRole } from "@testing-library/dom";
import { render } from "@tests/helpers/render";
import ChatAction from "@/components/site-shell/action-rail/ChatAction.astro";

it("renders an independent labeled chat control", async () => {
  const body = await render(ChatAction, {
    config: { enabled: true, visibleOn: "desktop" },
  });
  const chat = getByRole(body, "button", { name: "Чат" });
  expect(chat).toHaveAttribute("data-action-rail-chat");
  expect(chat.closest("nav")).toBeNull();
  expect(chat.querySelector(".lucide-message-circle")).toHaveAttribute(
    "stroke-width",
    "2.5",
  );
  expect(chat.querySelectorAll(".action-rail-chat-typing span")).toHaveLength(
    3,
  );
});

it("omits disabled chat", async () => {
  const body = await render(ChatAction, {
    config: { enabled: false, visibleOn: "desktop" },
  });
  expect(body.querySelector("[data-action-rail-chat]")).toBeNull();
});
