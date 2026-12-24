import { renderToStaticMarkup } from "react-dom/server";
import { TrailerButton } from "@/components/trailer-button";

it("does not load YouTube until it is opened", () => {
  const html = renderToStaticMarkup(
    <TrailerButton videoKey="abc" title="Example" />,
  );

  expect(html).toContain("Watch trailer");
  expect(html).not.toContain("youtube");
});
