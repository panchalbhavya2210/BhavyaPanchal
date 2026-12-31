This portfolio is a small, statically prerendered SvelteKit site deployed on Vercel. After the latest content pass, a performance review flagged four things: a large analytics footprint, late-loading fonts, render-blocking CSS, and a mobile Lighthouse run that could not even report an LCP. This is what I changed, and the lab numbers before and after.

The caveat first: these are synthetic Lighthouse runs against a local production build, not field data. Real devices, networks and extensions will vary.

## Remove the duplicate analytics stack

The page loaded Google Tag Manager and a direct Google Analytics snippet. Together they produced three analytics script requests and roughly 479 KiB of transfer. The direct snippet queued its gtag config, while the GTM container loaded a second gtag.js beside it — the exact duplicate the audit suspected.

The fix was to keep one integration. GTM was removed, the direct GA4 config stays, and gtag.js is no longer part of the critical path:

- the inline snippet queues `gtag('js')` and `gtag('config', 'G-LQJDCQ1ZPR')` immediately, so no commands are lost;
- `gtag.js` is injected on the first user interaction (`pointerdown`, `keydown`, `touchstart` or `scroll`);
- readers who never interact get it six seconds after the load event, so quiet sessions are still recorded once.

In a headless browser check, there were zero Google requests before interaction. After a scroll, exactly one `gtag/js` request and one `collect en=page_view` fired. No GTM request exists any more.

## Paint the hero on the first frame

The old version had an intro loader and a `data-intro` gate that kept the hero copy at `opacity: 0` until hydration removed the attribute. The copy, buttons and artwork then animated in with staggered opacity and blur transitions. It looked nice, but it made the first paint depend on JavaScript and animation time. On a throttled mobile run, Lighthouse reported no reliable LCP at all.

Above-the-fold content should be painted in its final state immediately. I removed the intro loader and the entrance opacity/blur animations. The hero heading, supporting copy, buttons and artwork now render complete in the server-rendered HTML and CSS. The only remaining motion is the pointer-driven silk bend on the artwork (fine pointers only) and the mobile technology marquee, which respects `prefers-reduced-motion`.

On the same local mobile Lighthouse profile, the performance score moved from 69 to 94–95, LCP settled around 0.9 s, and the LCP element — the hero description — is now reported consistently instead of going missing.

## Inline CSS, preload the right fonts, drop extra requests

Three smaller wins cleaned up the critical path:

- **Inline the bootstrap.** The theme and weekday-palette script moved from an external `/init.js` request into a small inline script in `app.html`. It still runs before paint, so there is no theme flash, but it no longer blocks rendering on a separate round trip.
- **Inline all app CSS.** SvelteKit's `inlineStyleThreshold` is set to 60,000 bytes, which covers every page and component stylesheet. First paint no longer waits on four cascading stylesheet requests.
- **Preload the above-the-fold fonts.** The site self-hosts three latin variable WOFF2 files — Space Grotesk for display, Inter for body and Geist Mono for labels — and all three are used in the hero. They are preloaded with `crossorigin` and declared with `font-display: swap`.
- **Read scroll position only when scrolling.** The header used to read `window.scrollY` in `onMount` right after hydration, forcing a layout pass. It now primes itself inside the first scroll handler instead.

## Send the right image bytes

Project previews were shipping only 800w and 1600w variants. On desktop cards displayed around 400 px wide, browsers still picked the 800w file. Every project visual now has 480w, 800w and 1600w AVIF and WebP variants, and the `sizes` hints match the actual grid width so desktop cards choose the 480w file. The featured Wallnut visual on `/work` loads eagerly with `fetchpriority="high"` because it is the page's largest above-the-fold image.

## The results

On a local production build, Lighthouse reported:

- **Desktop:** 100 performance, 100 accessibility, 100 best practices, 100 SEO. FCP and LCP around 0.3 s, total blocking time around 20 ms, cumulative layout shift 0, speed index around 0.5 s.
- **Mobile:** 94–95 performance, 100 accessibility, 100 best practices, 100 SEO. FCP and LCP around 0.9 s, total blocking time roughly 250–290 ms, cumulative layout shift effectively 0, speed index around 1.0 s, main-thread work around 2.9 s.

The remaining mobile blocking time is mostly Svelte hydration and first style/layout work, not third-party scripts. Real-user monitoring is the honest next step: lab scores change with hardware and network, and a good Lab score is not the same as a fast experience for every visitor.

## What I would take to the next project

Treat third-party scripts as guests, not residents. Load them after the page can stand on its own, and verify exactly what a tag manager is actually loading before trusting it. Design the first paint to be the finished design, not a curtain waiting for JavaScript. Give CSS, fonts and images explicit budgets. And when an audit gives you a number, reproduce it locally and check what moved — the useful part is not the score, it is knowing which request or animation caused it.
