// @vitest-environment node
// Verify the callback dialog remains unavailable and accessible by label.
import { expect, it } from "vitest";
import Component from "@/components/forms/callback/CallbackDialog.astro";
import { render } from "@tests/helpers/render";

it("renders a labeled dialog with disabled submission", async () => {
  const body = await render(Component);
  const dialog = body.querySelector("#callback-dialog");

  expect(dialog).toHaveAttribute("aria-labelledby", "callback-title");
  expect(dialog?.querySelector('[type="submit"]')).toBeDisabled();
  expect(
    dialog?.querySelector('a[href="/privacy-policy"]'),
  ).toBeInTheDocument();
});
