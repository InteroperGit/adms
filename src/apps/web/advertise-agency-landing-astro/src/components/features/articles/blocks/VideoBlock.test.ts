// @vitest-environment node
// Video blocks keep native controls and transcript content available.
import { expect, it } from "vitest";
import VideoBlock from "@/components/features/articles/blocks/VideoBlock.astro";
import { render } from "@tests/helpers/render";

it("renders native video metadata and an optional transcript", async () => {
  const body = await render(VideoBlock, {
    block: {
      type: "video",
      status: "published" as const,
      src: "/fixture.mp4",
      alt: "Fixture video",
      width: 16,
      height: 9,
      caption: "Caption",
      transcript: "Transcript",
    },
  });
  expect(body.querySelector("video")).toHaveAttribute("controls");
  expect(body.querySelector("source")).toHaveAttribute("type", "video/mp4");
  expect(body.querySelector("figcaption")).toHaveTextContent("Caption");
  const transcript = body.querySelector("details.video-transcript");
  expect(transcript).not.toHaveAttribute("open");
  expect(transcript?.querySelector("summary")).toHaveTextContent(
    "Текстовая расшифровка",
  );
  expect(transcript?.querySelector("p")).toHaveTextContent("Transcript");
});

it("selects webm MIME metadata, poster and native fallback links", async () => {
  const body = await render(VideoBlock, {
    block: {
      type: "video",
      status: "published" as const,
      src: "/fixture.webm?preview=1",
      poster: "/poster.webp",
      alt: "<b>Video</b>",
      width: 16,
      height: 9,
    },
  });
  expect(body.querySelector("source")).toHaveAttribute("type", "video/webm");
  expect(body.querySelector("video")).toHaveAttribute("poster", "/poster.webp");
  expect(
    body.querySelectorAll('a[href="/fixture.webm?preview=1"]'),
  ).toHaveLength(2);
  expect(body.querySelector("b")).toBeNull();
  expect(body.querySelector(".video-transcript")).toBeNull();
});

it("normalizes video extensions before selecting the MIME type", async () => {
  const body = await render(VideoBlock, {
    block: {
      type: "video",
      status: "published" as const,
      src: "/fixture.WEBM?preview=1",
      alt: "Fixture video",
      width: 16,
      height: 9,
    },
  });

  expect(body.querySelector("source")).toHaveAttribute("type", "video/webm");
});

it("optimizes bundled video posters through Astro assets", async () => {
  const body = await render(VideoBlock, {
    block: {
      type: "video",
      status: "published" as const,
      src: "/fixture.mp4",
      poster: "/src/assets/services/neon-demo.png",
      alt: "Fixture video",
      width: 1280,
      height: 720,
    },
  });
  const poster = body.querySelector("video")?.getAttribute("poster");

  expect(poster).toContain("/_image?");
  expect(poster).toContain("f=webp");
  expect(poster).not.toBe("/src/assets/services/neon-demo.png");
});
