// @vitest-environment node
// The chart's semantic data view exercises the shared table component.
import { expect, it } from "vitest";
import ChartBlock from "@/components/features/articles/blocks/ChartBlock.astro";
import { render } from "@tests/helpers/render";

it("renders the shared table with accessible labels and numeric values", async () => {
  const body = await render(ChartBlock, {
    block: {
      type: "chart",
      chartType: "line",
      unit: "units",
      series: [{ name: "Orders", points: [{ label: "Jan", value: 12 }] }],
    },
  });

  expect(body.querySelector(".table-scroll")).toHaveAccessibleName(
    "Период, Orders",
  );
  expect(body.querySelector("table")).toHaveAccessibleName("Период, Orders");
  expect(body.querySelectorAll("thead th")).toHaveLength(2);
  expect(body.querySelector("tbody")).toHaveTextContent("12 units");
  expect(body.querySelector(".table-stack")).toBeNull();
  expect(body.querySelector(".scroll-hint")).toBeInTheDocument();
});
