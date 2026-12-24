import { renderToStaticMarkup } from "react-dom/server";
import { WatchProviders } from "@/components/watch-providers";
import type { WatchOptions } from "@/types/movie";

const provider = {
  provider_id: 1,
  provider_name: "Example TV",
  logo_path: "/logo.png",
};
const link = "https://www.themoviedb.org/movie/1/watch?locale=US";

function render(options: WatchOptions | null) {
  return renderToStaticMarkup(<WatchProviders options={options} region="US" />);
}

it("groups providers and credits JustWatch", () => {
  const html = render({ link, flatrate: [provider], rent: [provider] });

  expect(html).toContain("Stream");
  expect(html).toContain("Rent");
  expect(html).not.toContain("Buy");
  expect(html).toContain("Example TV");
  expect(html).toContain("JustWatch");
  expect(html).toContain(link);
});

it("renders nothing when there is nowhere to watch", () => {
  expect(render(null)).toBe("");
  expect(render({ link })).toBe("");
});
