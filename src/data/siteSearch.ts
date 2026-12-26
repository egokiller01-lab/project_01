import { localizedPath } from "./navigation";
import { getStaticPage } from "./pages";
import { processLabels, productSlugs, products } from "./products";
import type { Locale } from "../types";

export const searchPaths: Record<Locale, string> = {
  ko: "/ko/search/",
  en: "/en/search/",
  vi: "/vi/search/",
};

export const searchCopy = {
  ko: {
    label: "홈페이지 검색",
    button: "검색",
    example: "예: 무전해 니켈, 도금, 품질관리",
    title: "검색 결과",
    description: "PLACHEM 홈페이지의 공개 제품, 공정, 기술자료를 검색합니다.",
    prompt: "제품명, 공정명 또는 기술자료 키워드를 입력해 주세요.",
    none: "검색 결과가 없습니다. 다른 검색어로 다시 검색해 보세요.",
    count: "검색 결과 {count}건",
    noScript: "홈페이지 검색을 이용하려면 JavaScript를 켜 주세요.",
    guide: "공개 기술자료 안내 보기",
    page: "기술·공정",
    product: "제품·공정",
  },
  en: {
    label: "Search the website",
    button: "Search",
    example: "e.g. electroless nickel, plating, quality",
    title: "Search Results",
    description:
      "Search PLACHEM’s public product, process and technical pages.",
    prompt: "Enter a product, process or technical keyword.",
    none: "No results. Try a different search term.",
    count: "{count} search results",
    noScript: "Enable JavaScript to use the website search.",
    guide: "Browse the public technical guide",
    page: "Technical & process",
    product: "Product & process",
  },
  vi: {
    label: "Tìm kiếm trên trang web",
    button: "Tìm kiếm",
    example: "Ví dụ: niken hóa học, mạ, chất lượng",
    title: "Kết quả tìm kiếm",
    description:
      "Tìm các trang công khai về sản phẩm, quy trình và kỹ thuật của PLACHEM.",
    prompt: "Nhập tên sản phẩm, quy trình hoặc từ khóa kỹ thuật.",
    none: "Không tìm thấy kết quả. Hãy thử một từ khóa khác.",
    count: "{count} kết quả tìm kiếm",
    noScript: "Bật JavaScript để sử dụng tìm kiếm trên trang web.",
    guide: "Xem hướng dẫn kỹ thuật công khai",
    page: "Kỹ thuật và quy trình",
    product: "Sản phẩm và quy trình",
  },
} satisfies Record<Locale, Record<string, string>>;

export function publicSearchEntries(locale: Locale) {
  const copy = searchCopy[locale];
  const publicPages = [
    "knowledge",
    "solutions",
    "technology",
    "quality",
  ] as const;

  return [
    ...products[locale].map((item) => {
      const slug = productSlugs.find((candidate) => candidate === item.slug);
      return {
        title: item.title,
        summary: item.summary,
        href: "/" + locale + "/products/" + item.slug + "/",
        category: copy.product,
        terms: [
          slug ? processLabels[locale][slug] : "",
          item.overview,
          ...item.materials,
          ...item.processes,
          ...item.checks,
        ].join(" "),
      };
    }),
    ...publicPages.map((key) => {
      const page = getStaticPage(locale, key);
      return {
        title: page.title,
        summary: page.description,
        href: localizedPath(locale, key),
        category: copy.page,
        terms: page.sections
          .flatMap((section) => [
            section.title,
            section.summary,
            ...(section.items ?? []),
          ])
          .join(" "),
      };
    }),
  ];
}
