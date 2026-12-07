<!-- readme-standard: 2026-11-02 -->
<img src="assets/banner.svg" alt="Heather's AstroLog, FindYourFeathers: kept ready, a record of what is done to this home, in plain words. A sun held by an open circle, with four waves drawing in beneath it, in sage on a dark ground." width="100%">

# <img src="assets/icons/scroll-text.svg" width="32" height="32" alt=""> `FindYourFeathers` · the AstroLog

*Kept ready: a record of what is done to the home on GitHub kept for Heather, in plain words.*

This room is part of a home on GitHub kept for Heather. Christopher W ([@drasticstatic](https://github.com/drasticstatic)),
a friend, set it up as a gift and keeps it. Nothing here speaks for Heather yet, and Heather decides what stays.

![Kind](https://img.shields.io/badge/Kind-built_pages-4f8a63?style=flat-square)
![Status](https://img.shields.io/badge/Status-kept_ready-1f3b2c?style=flat-square)
![Changed](https://img.shields.io/badge/Changed-2026--12--03-3f6e51?style=flat-square)
![For](https://img.shields.io/badge/For-Heather-64748b?style=flat-square)

<img src="assets/icons/map-pin.svg" width="16" height="16" alt=""> **You are here:** FindYourFeathers › `changelog-astro-public` · public · twin of `changelog-astro` (private): only built pages would arrive here, and none has

## <img src="assets/icons/compass.svg" width="24" height="24" alt=""> TL;DR

1. <img src="assets/icons/eye.svg" width="16" height="16" alt=""> **Nothing has been published here.** The record is kept ready in a private repository, with two drafts. It opens only when an owner says so, and Heather decides whether it ever does.
2. <img src="assets/icons/sprout.svg" width="16" height="16" alt=""> **Whose home this is.** A place being kept for Heather. Heather's own site is [findyourfeathers.org](https://www.findyourfeathers.org), and nothing here changes it.
3. <img src="assets/icons/gift.svg" width="16" height="16" alt=""> **Nothing is asked of anyone.** If this page and one quiet front page are all there is, that is how it should be.

## <img src="assets/icons/shield-check.svg" width="24" height="24" alt=""> How this repository would work

```mermaid
flowchart LR
  S["FindYourFeathers/changelog-astro<br/>(private: entries, drafts, the site's code)"] -->|"build, then only the built pages,<br/>after a tripwire that reads every file"| P["this repository<br/>(public)"]
  P --> V["visitors"]
```

Every entry is written in a private repository. Once the record opens, an automatic job builds the site, reads every
file it is about to publish (no keys, no notes, no picture or font outside `assets/`), and brings only the built pages
here as one ordinary commit. It never force-pushes. Until its key exists, it does nothing at all.

| This repository holds | Written by |
| --- | --- |
| this `README.md`, `LICENSE`, `LICENSE-CONTENT` | the first commit, and after that by pull request; the automatic copy never touches them |
| everything else (today one quiet `index.html`, `assets/`, `.nojekyll`; later the pages) | the first commit today; the automatic copy only, once the record opens |

The pages set no cookies, run no analytics and load nothing from another site. Search engines are asked not to list
them, until Heather says otherwise.

## <img src="assets/icons/git-pull-request.svg" width="24" height="24" alt=""> Suggest a change

A page is corrected in the private repository it is built from. For this `README.md`, open an [issue](../../issues) or
a pull request against `main`; a person with the role merges it. Not on GitHub? One message to Christopher is enough.

<sub><code>FindYourFeathers</code> on GitHub · [profile](https://github.com/FindYourFeathers) · code MIT, words CC BY-SA 4.0 (`LICENSE`, `LICENSE-CONTENT`); the Find Your Feathers name is Heather's. Icons: Lucide (ISC), see <code>assets/icons/LICENSE</code>. Set up as a gift by Christopher W.</sub>
