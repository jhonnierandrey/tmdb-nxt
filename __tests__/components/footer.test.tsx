import { renderToStaticMarkup } from "react-dom/server";
import { Footer } from "@/components/footer";

it("credits TMDB with its logo and the notice its terms require", () => {
  const html = renderToStaticMarkup(<Footer />);

  expect(html).toContain('alt="TMDB"');
  expect(html).toContain("https://www.themoviedb.org");
  expect(html.replace(/\s+/g, " ")).toContain(
    "This product uses the TMDB API but is not endorsed or certified by TMDB.",
  );
});
