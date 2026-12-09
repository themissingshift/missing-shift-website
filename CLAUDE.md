# Missing Shift website

Read this first in every session.

## What this is
The website of Missing Shift, a car media brand (films on YouTube, reviews, a printed magazine), owned by Luciani Global Limited. It has nothing to do with Luciani Unlimited.

Live at https://themissingshift.com

## How publishing works
* Everything the public sees is in the `site/` folder. Nothing outside `site/` is served.
* Commit and push to `main`. The Hetzner server (2.29.204.207, project "The Missing Shift") pulls from GitHub every two minutes, so a push is live within two minutes. No build step, no deploy command.
* Publish changes yourself (commit and push) once Elyes approves them. Do not ask him to run git.
* Every time content.js, site.js, brand.css or pages.css changes, bump the `?v=` stamp on those links in every HTML page (for example `?v=20261209a` becomes `?v=20261210a`). Without it, browsers keep showing the old copy.

## Files
* `site/index.html` is the homepage (the "Night Shift" design).
* `site/content.js` holds all films, reviews, shows and scoring. Add new films and reviews there, at the top of their list. While `films` or `reviews` is empty, the page shows the shows and the scoring system instead.
* `site/brand.css` holds the brand: colours, fonts, the logo mark and the cut headline effect.
* `site/img/` holds photos. Current photos are free Pexels stock until Elyes supplies his own.
* `site/404.html` is the page for wrong addresses.
* The newsletter form posts to `/api/newsletter`, a small service on the server. Do not change that path.

## Brand rules
* Name: Missing Shift. Never "The Missing Shift" in copy and never "Missing Shift Media".
* Colours: Olive Drab #4F5B22, Chalk #F3F0E7, Ink #151515, Concrete #B5B1A7. No red, black and white combinations that read like MotorTrend.
* Fonts: Archivo at width 125, weight 900 for headlines (Archivo Expanded Black), Instrument Serif italic for the voice lines.
* Logo: the Shifted S, cut in two with a small gap and the bottom half shifted right.
* Tone: dynamic car media, a little posh, never luxury lounge language.

## Writing rules for every word of copy
* No hyphens and no dashes of any kind.
* No semicolons.
* Never publish made up films, reviews, scores or quotes as if they were real.

## Images
* Never crop Elyes's own photos to force a fit. If a slot needs a new image, give him a prompt with the exact ratio and size so he can generate it.
* Car image prompts: name the exact model, vary the cars, realistic natural light, true colours, attractive real settings.
