// @vitest-environment node
import { expect, it } from "vitest";
import { serviceImageSchema } from "@/validation/catalog/serviceImage";

const image = {
  src: "/service.png",
  alt: "Workshop sign",
  width: 1200,
  height: 800,
  source: "Agency",
  projectContext: "Agency workshop",
  publicationPermission: "Approved",
  approved: true,
  desktopFocalPoint: { x: 50, y: 50 },
  mobileFocalPoint: { x: 50, y: 50 },
};

it("accepts approved media with valid dimensions and focal points", () => {
  expect(serviceImageSchema.parse(image)).toEqual(image);
});

it.each([
  { src: "//external.test/image.png" },
  { width: 0 },
  { height: 1.5 },
  { source: " " },
  { desktopFocalPoint: { x: 101, y: 50 } },
])("rejects invalid service image metadata %j", (change) => {
  expect(serviceImageSchema.safeParse({ ...image, ...change }).success).toBe(
    false,
  );
});
