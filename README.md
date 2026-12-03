# The Day in One Picture — Thursday 3 December 2026

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/kerbaujoget439-bit/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/kerbaujoget439-bit/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

Entry for the [make.fun](https://make.fun/bounty/news-image-20261203)
**news-image-20261203** bounty: one image summing up the world's news of
Thursday 3 December 2026.

## What the picture shows

A one-page newspaper front page, "The Day in One Picture", built from the
news of that single day:

- **3 illustrated leads** — Kim Jong Un meeting Xi Jinping in Beijing on
  his first state visit to China, the Russian strikes on Kyiv that killed
  9 and damaged the UK ambassador's home and the German embassy, and the
  Pentagon's report that China tested a space weapon in low orbit.
- **24 more stories in a grid** across regions and fields: the Trump–
  Eisenkot call on Iran, the Washington Post report that Iran used
  Starlink in attacks on US forces, the UN report on war crimes in
  Lebanon, the Myanmar bus crash, two MSF staff killed in Gaza, a judge
  halting a firing-squad execution, the Air Force cloud breach, OpenAI
  countersuing Apple, Sinner's knee surgery, Hasina's planned return,
  the Falklands drilling ruling, settlers burning West Bank churches,
  Pantone's 2027 colour, Chile freeing French athletes, the New Jersey
  killings, Rubio's warning on Ukraine, Paraguay's ex-first lady charged,
  the Cape Town funeral probe, the EU boarding a "shadow fleet" ship,
  Lebanon arresting Austin Tice's jailer, El Salvador's mass gang trial,
  Trump defending the John Wayne airport name, India's sliding stocks,
  and the UK–EU youth-visa cap — **30 story units in total**, plus a
  numbers strip (9, 24, 122, 560+, 100,000, 1.01%).
- **A DATE CHECK box** stating every story happened or was first reported
  on 3 December 2026, and naming the near-miss stories that were checked
  and left out (Warren Buffett died 1 Dec, Michael Caine died 1 Dec, the
  Alaska 7.5 quake 30 Nov, the Mexico 6.8 quake 1 Dec, the Botswana
  elephants reported 2 Dec).

Every story was checked against dated wire and press reports of
3 December 2026 before it went on the page; nothing from an earlier day is
presented as the day's news. Every picture on the page is drawn from
simple shapes by the build script — no photographs, no stock material.

## How it runs

`main.ts` (Node 22, standard library only, no network) copies the
pre-rendered `entry.png` — drawn locally while the entry was built — into
the output folder, after checking it is a PNG under the 1 MiB cap, and
verifies the copy with a SHA-256 check, so two runs write byte-identical
files:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png (1024x1024, under 1 MiB)
```

## Files

- `main.ts` — the entry program (validate + copy + verify).
- `entry.png` — the finished front page.
- `LICENSE` — MIT.
