// @vitest-environment node
// The shared inquiry layout keeps guidance, contacts and the form together.
import { expect, it } from "vitest";
import InquiryFormLayout from "@/components/forms/shared/InquiryFormLayout.astro";
import { orderInquiry } from "@/content/common/orderInquiry";
import { site } from "@/content/site";
import { render } from "@tests/helpers/render";

it("renders guidance, phone contacts and the caller form slot", async () => {
  const body = await render(
    InquiryFormLayout,
    {
      content: orderInquiry,
      phone: site.company.contacts.phone,
      workHours: site.company.contacts.workHours,
      headingLevel: "h2",
      id: "request",
    },
    { default: "<form aria-label='Request form'></form>" },
  );

  const layout = body.querySelector("#request.inquiry-layout")!;
  expect(layout.querySelector("h2")).toHaveTextContent(
    orderInquiry.guidance.title,
  );
  expect(layout.querySelectorAll(".inquiry-guidance li")).toHaveLength(
    orderInquiry.guidance.items.length,
  );
  expect(layout.querySelector(".inquiry-call a")).toHaveAttribute(
    "href",
    `tel:${site.company.contacts.phone.replace(/[^+\\d]/g, "")}`,
  );
  expect(layout).toHaveTextContent(site.company.contacts.workHours);
  expect(
    layout.querySelector("form[aria-label='Request form']"),
  ).toBeInTheDocument();
});

it("supports the homepage heading level", async () => {
  const body = await render(InquiryFormLayout, {
    content: orderInquiry,
    phone: site.company.contacts.phone,
    workHours: site.company.contacts.workHours,
    headingLevel: "h3",
  });

  expect(body.querySelector(".inquiry-guidance h3")).toHaveTextContent(
    orderInquiry.guidance.title,
  );
  expect(body.querySelector(".inquiry-guidance h2")).toBeNull();
});
