# Design

The artwork is the focus. The interface stays dark and quiet so posters and backdrops stand out.

## Foundations

| Item | Value | Where |
| --- | --- | --- |
| Background | Tailwind `neutral-950` | `layout.tsx` |
| Accent | `marquee` (`#ffc233`) | `globals.css` |
| Headings | Sofia Sans Extra Condensed (`font-display`) | `layout.tsx` |
| Body text | Sofia Sans (`font-sans`) | `layout.tsx` |
| Content width | `max-w-7xl` | Each section |

Use the accent for main buttons, ratings, upcoming dates, hover and focus. Style with Tailwind utilities; keep `globals.css` for theme tokens and animations.

## Images

- Darken backdrops only behind text and at the edge that meets the page.
- Use `FadeImage` for images below the first screen. It loads them lazily.
- Use `HeroBackdrop` for full-width artwork. It shows a shimmer until the image loads.
- Set `preload` only on the main image at the top of a page, such as the first slide.
- Give every image a fixed-size container so the page doesn't shift as it loads.

The poster grid has 2, 3 or 6 columns. Keep the number of movies divisible by 6 so that every row is full.

## Phones

- Check pages in portrait and landscape, from 320px wide.
- Use the `short:` variant from `globals.css` for phones held sideways. They get the tablet layout but have little height.
- Give links and buttons a 44px tap area. Use `pointer-coarse:` when the extra space is only needed on touch screens.

## Motion

- `Reveal` fades in each direct child once, as it scrolls into view. Wrap a grid or a heading with it.
- Posters lift and zoom slightly on hover. Buttons and posters shrink slightly when pressed.
- Hero artwork scrolls slower than the page and hero text slightly faster. This is CSS only (`parallax-back` and `parallax-front`), and browsers without scroll-driven animations show a normal hero.
- The home slider only moves when the visitor swipes, scrolls or uses its controls.
- The static on the "not found" page has a pause button, and starts paused for visitors who prefer reduced motion.
- Avoid unrequested autoplay (a trailer plays only after the visitor opens it), automatic carousels and animations that delay interaction.

`Reveal` and `FadeImage` only hide content after the page is interactive, so everything stays visible without JavaScript.

## Accessibility

- Parallax, fade, slide, lift and zoom effects are turned off for visitors who prefer reduced motion.
- Interactive elements are at least 44px tall, in the footer on touch screens only.
- Keyboard focus has a visible accent outline.
- Decorative images have empty alt text.

## TMDB and JustWatch credits

The footer must keep the TMDB logo and the exact notice from the [TMDB FAQ](https://developer.themoviedb.org/docs/faq). Don't recolour, stretch or rotate the logo, and keep it less prominent than the site's own name.

"Where to watch" must name JustWatch as the source. TMDB can revoke API access without it.
