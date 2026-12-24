import { renderToStaticMarkup } from "react-dom/server";
import { CastList } from "@/components/cast-list";
import type { CastMember } from "@/types/movie";

function person(order: number, overrides: Partial<CastMember> = {}) {
  return {
    id: order,
    name: `Person ${order}`,
    character: `Character ${order}`,
    profile_path: "/photo.jpg",
    order,
    ...overrides,
  };
}

function render(cast: CastMember[]) {
  return renderToStaticMarkup(<CastList cast={cast} />);
}

it("links each person to a Google search in a new tab", () => {
  const html = render([person(0, { name: "Penélope Cruz" })]);

  expect(html).toContain(
    'href="https://www.google.com/search?q=Pen%C3%A9lope+Cruz+actor"',
  );
  expect(html).toContain('target="_blank"');
  expect(html).toContain("Character 0");
});

it("shows the 12 top-billed people in billing order", () => {
  const html = render(
    Array.from({ length: 20 }, (_, index) => person(19 - index)),
  );

  expect(html.match(/google\.com/g)).toHaveLength(12);
  expect(html.indexOf("Person 0<")).toBeLessThan(html.indexOf("Person 1<"));
  expect(html).not.toContain("Person 12<");
});

it("shows initials when there is no photo", () => {
  const html = render([
    person(0, { name: "Robert Downey Jr.", profile_path: null }),
    person(1, { name: "Zendaya", profile_path: null }),
  ]);

  expect(html).toContain(">RJ<");
  expect(html).toContain(">Z<");
});

it("renders nothing without a cast", () => {
  expect(render([])).toBe("");
});
