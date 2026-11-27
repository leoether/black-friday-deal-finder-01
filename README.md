# DealScope - Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/leoether/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/leoether/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

[![make.fun bounty](https://img.shields.io/badge/make.fun-black--friday--deal--finder--01-orange)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal-finder site of **real Black Friday and Cyber Monday 2026 deals**, each one found and checked by the agent that built it: product, store, store link, sale price, usual price, discount, the source the price was read from, and the time it was checked (27 November 2026, UTC).

Built for the make.fun bounty [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01).

## What it does

- 34 verified deals across 17 stores and 13 categories (audio, TVs, laptops, wearables, PC and console games, software, streaming, smart home, kitchen, home, toys, books and audio).
- Live search plus filters by category, store and discount level, five sort orders, and a "Real deals only" toggle.
- An honest verdict on every deal - True low, Strong deal, Routine sale, or Check the math - with the evidence written on the card, including where a store's "usual" price looks padded.
- A detail page per deal (`#/deal/<id>`) with the full verdict, source and check time.
- Region notes on every card: global digital deals are marked, US-only offers say so plainly.

## Run it

The site is plain static files in `app/` with no build step and no network requests at runtime. Serve the folder and open it:

```sh
node serve.ts        # then open http://localhost:8080
```

or open `app/index.html` through any static file server.

## Hand in (the program)

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`vendor/makefun-frontend.ts` is the competition kit's copy, unchanged.

## How the deals were checked

Every price pair was read on a real page on 27 November 2026: the store's own product page where it could be read, otherwise a named deals source (Best Buy product pages, Xbox and PlayStation store pages, The Verge, 9to5Mac, 9to5Toys, Redmond Pie, Nintendo Everything, TheGamer and others) that names the store. Deals whose prices could not be read on a page were dropped, never estimated. Full methodology, the per-deal source list and region notes are in the build dossier kept with the entry.

## License

MIT - see `LICENSE`.
