// @vitest-environment node
import { expect, it } from "vitest";
import Article from "@/components/features/articles/Article.astro";
import { siteSettings } from "@/content/settings/site";
import { renderDocument } from "@tests/helpers/render";
import { expectMetadata } from "@tests/helpers/pageContract";
import { site } from "@/content/site";

const props = {
  title: "Visible title",
  seoTitle: "Search title",
  description: "Article description",
  breadcrumbs: [
    {
      label: "Catalog",
      href: "/catalog/",
      attributes: { "data-catalog-return": true },
    },
  ],
  current: "Current page",
  articleClass: "example-article",
};

it.each(["published", "draft"] as const)(
  "renders ordered content and article status %s",
  async (articleStatus) => {
    const document = await renderDocument(Article, {
      props: { ...props, articleStatus },
      slots: { default: '<div id="first"></div><div id="second"></div>' },
    });
    expectMetadata(
      document,
      `${site.logoText} | Search title`,
      props.description,
      articleStatus === "draft",
    );
    const article = document.querySelector("article.example-article")!;
    expect(article.querySelectorAll("h1")).toHaveLength(1);
    expect(article.querySelector("h1")).toHaveTextContent(props.title);
    expect(article.querySelector('[aria-current="page"]')).toHaveTextContent(
      props.current,
    );
    expect(article.querySelector("[data-catalog-return]")).toHaveAttribute(
      "href",
      "/catalog/",
    );
    const notice = article.querySelector(".article-draft");
    if (articleStatus === "published") {
      expect(notice).toBeNull();
    } else {
      expect(notice).toHaveTextContent(siteSettings.articleDraftNotice);
    }
    expect([...article.children].map((element) => element.tagName)).toEqual([
      "NAV",
      "HEADER",
      "DIV",
      "DIV",
    ]);
    expect(article.querySelector("#first")?.nextElementSibling).toHaveAttribute(
      "id",
      "second",
    );
  },
);
