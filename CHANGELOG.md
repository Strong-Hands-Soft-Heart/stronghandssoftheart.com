# Changelog

Notable changes to stronghandssoftheart.com. The project uses [Semantic Versioning](https://semver.org/).

## [3.1.5] - 2026-12-27

- Put the cave back in the Chronicle of Remembrance trailer, re-rendered with the game's new cave lighting; the trailer ends on the horde again (36 s).

## [3.1.4] - 2026-12-26

- Re-render the Chronicle of Remembrance trailer and stills offline with Godot's Movie Maker, so every frame is a real game frame; the old takes moved at about 5 to 10 frames a second. The cave is left out for now (23 s), and the cave thumbnail is now the New Game screen.

## [3.1.3] - 2026-12-26

- Replace the Chronicle of Remembrance clip with a 45-second trailer cut from four new takes (night in the Old Wood, golden hour, choosing your Champion, the horde in the cave), and its thumbnails with the cave horde and the golden-hour camp. Footage recorded on Razor from the game's own trailer takes and New Game screen. The lead video now fills its frame.

## [3.1.2] - 2026-12-26

- Link Sky First Oil Painting at its canonical address, https://sfop.stronghandssoftheart.com (the wet-on-wet-studio address redirects there), on Tools, Home and in `/llms.txt`.

## [3.1.1] - 2026-12-26

- Link Sky First Oil Painting at its own address, https://wet-on-wet-studio.stronghandssoftheart.com (was wet-on-wet-studio.vercel.app), on Tools and in `/llms.txt`.

## [3.1.0] - 2026-12-26

- Rebuild the home page's "What I make" table: every row has the same shape (icon, name, what it is, status badge), with aligned columns, and only rows with a page are links. Music is now a full row instead of a footnote.
- Add Chronicle of Remembrance, the action RPG in pre-alpha, with stills and a 20-second clip from its trailer takes, and The Object, the art project free in the browser and on itch.io, with pictures from its itch.io page. They appear on Home and Games.
- Add an AI and frontier models section, on Home and Consulting: every game and tool here is built with AI agents running frontier models from the major labs, and how that becomes the consulting work. No lab, model or tool is named.
- `WorkRow` leads with the clip when there is one, so its poster isn't shown twice.
- No horizontal rules: the divider lines between sections, work rows, points, the page head and the footer are gone; spacing and white cards on grey do the separating now.
- `/llms.txt` lists The Object, Chronicle of Remembrance and the AI section.

## [3.0.0] - 2026-12-26

- Rebuild the site around what SH&SH makes and publishes now: games, free tools, books, soap and consulting. The navigation is Games, Tools, Books, Soap, Consulting, About.
- New home page: Uplift leads on the deep surface with its own pictures, then the two games on the way, the tools, the books, a table of everything with its status, the network, and the soap sign-up.
- Add a Games page: Uplift (free to play in the browser while in playtest), and Cute Dragons X and Rescue Copter X, in progress for the App Store, Steam and itch.io, with no release date yet.
- Add a Tools page: Sky First Oil Painting, Keys Wizard and Peak Hold (free, open source, MIT), Fermata (coming to the Mac, no date yet), and Jam Buddy X (a drummer that follows along; screenshots and a 20-second muted clip only, not available yet).
- Screenshots of Fermata (from its snapshot tests), Rescue Copter X (captured in the game) and Jam Buddy X (from its demos). `WorkRow` can show a short video that plays only when pressed.
- Pictures on both pages are frames and screenshots of the games and tools themselves. New components: `Shot`, `WorkRow`, `Showcase`; new styles for the showcase, work rows, facts and the index; three Lucide icons (`gamepad-2`, `paintbrush`, `music`).
- Remove Notes from the site: the page, the home section, the nav and footer links, and llms.txt. `/notes` redirects (temporarily) to notes.antoniwan.online. Consulting's selected work lists Uplift in its place.
- Soap is now planned for early 2027 (was late 2026), on Home, Soap, Contact and llms.txt.
- `/llms.txt` gains Games and Tools sections built from the same data as the pages.

## [2.8.2] - 2026-11-15

- Send the site's uncaught script errors to Stats, shown in its Errors tab (Umami 3.5.0). Umami strips emails, tokens, and query strings from each report.

## [2.8.1] - 2026-11-11

- The home page answers a request for Markdown (`Accept: text/markdown`) with the site's `llms.txt` as `text/markdown`, and both versions of the home page carry `Vary: Accept`. Browsers still get the HTML page.
- Agents that ask for Markdown (`Accept: text/markdown`) at an address with no page now get a short Markdown 404 that links to `/llms.txt`, the sitemap, and the home page. The status stays 404, and browsers get the same HTML 404 page as before.

## [2.8.0] - 2026-11-11

- Add a real Contact page at `/contact` (it used to redirect to the consulting form): the email, the contact form with Other as its topic, what to write about (consulting, soap, books, a collaboration), the company's legal name and state, and a link to the privacy policy. The footer and About link to it. `/llms.txt` lists it.
- The Organization in the structured data gains a `contactPoint`: the public email, the Contact page, customer service, English and Spanish. The address stays Florida, US.
- `/privacy` redirects to `/privacy-policy`.

## [2.7.1] - 2026-10-30

- Add the shared coding standards (antoniwan/ai `shared/standards` v1): `.editorconfig`, LF line endings, a format check, ESLint correctness rules, no unused locals or parameters, and a CI workflow that runs them with the type check and build. Three files reformatted; no words changed.

## [2.7.0] - 2026-10-29

- Count each call to action in Stats: every `Button` takes a `cta` name and sends a `cta` click event with that `label` (Get Soap Updates, Tell Me What You Need, Write to Me, Send Message, each book's Read and Source, each card's link, and the rest), and so do the email links. One that leaves the site also carries `to` and `url` instead of a second `outbound` event. The privacy line now says it counts button clicks too. The founder's Tasteless page lists every label beside the site's views, so unused ones can go.

## [2.6.1] - 2026-10-29

- The privacy policy names Umami, self-hosted by us, among the services the site uses: it counts page views and clicks to other sites without cookies or storing IP addresses, and honors Do Not Track. Antonio asked for the line.

## [2.6.0] - 2026-10-29

- Count visits in Stats, the founder's self-hosted Umami shared with his other sites, next to Vercel Web Analytics: no cookies, no stored IP addresses, Do Not Track respected, and previews not counted. Clicks to other sites are recorded as an `outbound` event. It loads only when the build has `PUBLIC_UMAMI_HOST` and `PUBLIC_UMAMI_WEBSITE_ID`. The privacy policy does not name it yet; that text is Antonio's to change.
- Add `favicon.ico` (16, 32, and 48 px, drawn from `favicon.svg`) for the services that can't read an SVG icon, such as the icon lookup Stats uses.

## [2.5.1] - 2026-10-26

- `/llms.txt` links the founder's Projects page directly (the old `/code` address only redirected there), names Lifesworn as his own game, not one the company publishes, and calls antoniwan.online his site rather than a page of links.

## [2.5.0] - 2026-10-14

- Uplift, a Tower Game, joins What I Make as a fourth card: a tower-building game that plays in the browser, In progress, free to play while it is tested, with a link to uplifttowergame.com. Its icon is `layers`, already in the set. SH&SH is its publisher; the game's own structured data names the company.
- The site description and `/llms.txt` mention the game; `/llms.txt` links the game's own `llms.txt`.

## [2.4.0] - 2026-10-08

- The soap sign-up posts to Kit (form `10021397`, "Soap and launch updates") instead of Formspree. Kit sends a confirmation email first, so the form answers "Check your inbox to confirm your email."
- A thank-you on `/soap#thank-you`, where Kit sends readers after they confirm. It takes the place of the sign-up section: the mark draws itself, "Thank You." in heart, a note from Antonio, a link to the free books, and the same note in Spanish. CSS `:target` shows it, so it works without JavaScript.
- The Ground can gather: when the URL points at a `[data-sh-gather]` element in its host, every mark assembles at once in a quick cascade, holds, and returns to the drift. Under reduced motion it is one still frame with every mark assembled. New uniform `u_gather` in `design-system/ground.frag`.
- `KIT_FORM_ID` is typed `string`, so `astro check` accepts a set ID.

## [2.3.1] - 2026-10-08

- Fixed: Vercel Analytics recorded `/index.html` and `/consulting.html`. Canonicals already used the served path. Analytics now uses the same path.
- Fixed: leftover paths on `consulting.stronghandssoftheart.com` all redirected to `/consulting`. They now keep the path on www (`/privacy-policy` stays `/privacy-policy`). The host root still goes to `/consulting`.
- Pages send `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, and `frame-ancestors 'none'`.
- The main nav marks the current page. It now strips `.html` the same way canonicals do.
- The 404 document has `noindex`. Unknown paths still return HTTP 404.
- The Notes feed fetch has a 12s timeout. Invalid dates are skipped.
- IndexNow gives each request its own timeout. A failed shared endpoint still tries Bing.
- README stack line: sign-up posts to Formspree until the Kit form ID is set.
- Favicon: white stroke in dark chrome. Day ink is unchanged.
- Ground hides the canvas if the WebGL context is lost.

## [2.3.0] - 2026-10-07

- Home carries a `WebSite` node (`/#website`): the site's name, "Strong Hands, Soft Heart", with SH&SH and the legal name as alternates. Google can show it above the site's results instead of the bare domain. Its publisher is the Organization ID. The structured data is now one `@graph`.

## [2.2.0] - 2026-10-07

- IndexNow: each Vercel production build sends every sitemap URL to IndexNow (Bing and the other IndexNow engines), as Notes does. `src/utils/indexNow.ts` runs after the sitemap is written, only when `VERCEL_ENV` is `production` (or `INDEXNOW_FORCE=1`), and only when the live site already serves the key file `public/371bfc24-dd96-4308-8494-9a995e795ebb.txt`. It tries `api.indexnow.org`, then `www.bing.com` on a 403. It never fails the build.

## [2.1.2] - 2026-10-07

- Fixed: every page's canonical link and `og:url` ended in `.html` (`/index.html`, `/consulting.html`), an address Vercel redirects. They now match the served URLs (`/`, `/consulting`). The layout strips `.html` and `/index`, because `build.format` is `file`.
- The Organization in the structured data has an ID (`/#organization`), a Florida address region, and the GitHub organization. Its founder points at the Person ID that antoniwan.online defines (`https://antoniwan.online/#person`), so search engines can join the company, the founder and his writing.

## [2.1.1] - 2026-10-07

- The two picture books' source links point at their new home in the company's GitHub organization, Strong-Hands-Soft-Heart. The company publishes and hosts the books, so their repos moved there.

## [2.1.0] - 2026-10-07

- Vercel Web Analytics: `@vercel/analytics` and its Astro component at the end of every page. It counts page views without cookies, beside Google Analytics. The privacy policy names it under third-party services.

## [2.0.0] - 2026-10-07

The rebrand: white, black and strawberry; Unbounded and Geist; the Ground as entropy. Copy unchanged.

- Palette: white, black and Apple's Strawberry (#ff2f92). Tokens renamed to say what they are: `heart` (strawberry: fills, the hero phrase, the mark), `heart-ink` (a deeper strawberry for small text, 5.7:1 on white), `heart-tint`, `on-heart` (black on strawberry), `deep` and `on-deep` (the black surface). `earth`, `air` and `sun` are gone. Night is white on black. Every text pair checked at 4.5:1 or better; strawberry type only at 24px+.
- The mark now carries the name: Soft Heart above the equator in strawberry, Strong Hands below in black. Logos, seal, favicon, app icon and social card recoloured; the SHSH lockup regenerated in Unbounded by `scripts/build-lockup.mjs` (fontkit).
- Type: Unbounded for display, Geist for text, both variable and self-hosted. Fraunces and Source Serif stay with the books and Notes. No italic emphasis; the hero phrase is strawberry, upright.
- Ground v2: forty loose strokes drift in chaos; in eight places they assemble the mark (edges in ink, equator in strawberry), hold, and dissolve, on staggered 18-second cycles. The ground thins to a quarter inside the text block (`data-sh-shield`) so text keeps contrast. Still frame under reduced motion.
- Button variant `earth` → `heart` (hover turns the fill black); Badge tone `air` → `quiet`.
- Fixed: a `.sh-field` class collision that moved the sign-up field; a reserved word (`out`) in the shader that hid the canvas.

## [1.3.0] - 2026-10-07

- The Ground: a WebGL shader draws the mark's own geometry behind the hero, every page head and the deep call-to-action sections. A grid of diamond outlines with their equators, drifting and breathing; one horizon line in earth; a wash of air above and earth below; a trace of sun. Every colour is a design-system token, so day and night both work. Strokes stay between 5 and 14% so text keeps its contrast. One still frame under reduced motion; paused off-screen and when the tab is hidden; hidden without WebGL. About 6 KB of script, no library. The shader lives in the design system (`components/ground.frag`) and is copied to `design-system/ground.frag`.

## [1.2.0] - 2026-10-07

- Notes is Antonio's own writing, not a company publication. The Notes page, the home section, the About page, the footer, llms.txt, and the site description now say so; Notes is no longer a card under "What I Make".
- Consulting selected work lists two client sites (JuanAngustia.com, AbogadaJulia.com) instead of builds.software, which now redirects to antoniwan.online. llms.txt links the founder's code page instead.

## [1.1.2] - 2026-10-07

- The page no longer describes itself: the hero lead ("This page says what is ready…") is gone, and the hero reads "Soap, books and software. Made in Florida."
- "One person, and the people I know" is gone from the hero and the network heading; the network section is titled "Professionals I Trust" and its lead starts with the relationships.
- Soap: "What I Can Say Now" is now "What Each Label Will Carry".

## [1.1.1] - 2026-10-07

- "Networking" is not a field: it is the whole network, the professionals Antonio trusts in the areas where he is not the expert. Removed from the grid; the copy says so, with his examples (a copywriter for the copy, a robotics expert for a signage job). Eight fields sit four by two on desktop.

## [1.1.0] - 2026-10-07

- The network: the company is one person with a wide network, and the site now says so. The hero reads "One person, and the people I know"; a Network section on home and consulting lists the fields of the people Antonio can bring in, by discipline, with the rule "When someone else does part of the work, I name them."
- Contact form topics add "A Project That Needs a Team" and "An Introduction".
- Consulting services sit two by two; the two-column grid is two columns from 760px up.
- llms.txt describes the network.

## [1.0.0] - 2026-10-07

A new site, built from the SH&SH design system. It replaces the Next.js marketing site (`Strong-Hands-Soft-Heart/marketing-website`) and the separate consulting site (`consulting.stronghandssoftheart.com`).

- Astro 7, static, plain CSS from the design system; self-hosted Fraunces and Source Serif 4; day and night themes.
- Pages: home, soap, books, Notes, consulting, about, the logo essay, and the three legal pages.
- Consulting moved in: services, how I work, selected work, LinkedIn recommendations, reading list, and a contact form (Formspree).
- Soap sign-up for launch news (Kit when its form ID is set; Formspree until then).
- The latest Notes essays are read from Notes' JSON Feed at build time.
- Copy rewritten to the design system's honesty rules and status vocabulary.
- `/llms.txt`, generated from the same data as the pages; sitemap; robots.txt; Open Graph image from the SHSH lockup.
- Privacy policy and terms: the third-party list now names Formspree (it said "Freeform") and adds Kit.
