// @vitest-environment node
import { expect, it } from "vitest";
import OrderFormDetails from "@/components/forms/order-form/OrderFormDetails.astro";
import { render } from "@tests/helpers/render";

it("renders a closed disclosure with its heading and slotted fields", async () => {
  const body = await render(
    OrderFormDetails,
    {},
    { default: "<input name='message'>" },
  );
  const details = body.querySelector("details.order-form-details")!;

  expect(details).not.toHaveAttribute("open");
  expect(details.querySelector("summary")).toHaveTextContent(
    "\u0423\u043a\u0430\u0437\u0430\u0442\u044c \u0434\u043e\u043f\u043e\u043b\u043d\u0438\u0442\u0435\u043b\u044c\u043d\u044b\u0435 \u043f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u044b (\u043d\u0435\u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e)",
  );
  expect(details.querySelector("h3")).toHaveTextContent("2Параметры");
  expect(details.querySelector("input[name=message]")).toBeInTheDocument();
});
