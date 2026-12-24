import { renderToStaticMarkup } from "react-dom/server";
import { HeroSlider } from "@/components/hero-slider";

it("renders every slide and labels its controls", () => {
  const html = renderToStaticMarkup(
    <HeroSlider titles={["Dune", "Ray Gunn"]}>
      <p>First slide</p>
      <p>Second slide</p>
    </HeroSlider>,
  );

  expect(html).toContain("First slide");
  expect(html).toContain("Second slide");
  expect(html).toMatch(/aria-label="Show Dune" aria-current="true"/);
  expect(html).toMatch(/aria-label="Show Ray Gunn" aria-current="false"/);
  expect(html).toContain('aria-label="Next movie"');
});

it("hides the controls when there is only one slide", () => {
  const html = renderToStaticMarkup(
    <HeroSlider titles={["Dune"]}>
      <p>Only slide</p>
    </HeroSlider>,
  );

  expect(html).not.toContain("<button");
});
