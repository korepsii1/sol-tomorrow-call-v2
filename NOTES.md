# NOTES — SOL Tomorrow v2

## The call

SOL closes tomorrow at $60.50–$63.00. The range is anchored on the
$60.58 low printed on $5.9B of capitulation volume: that kind of flush
into a low usually marks short-term seller exhaustion, not the start of
a fresh leg down. BTC holding $47.6k keeps the tape rangebound while
flushed leverage resets. The call is falsified if SOL prints a
15-minute close below $59.50 or BTC loses $47,600.

## Why this version

- v2 replaces the v1 call ($69–$71) after SOL broke down through the
  $60s; the old range no longer matches the market.
- Ranked #1 by the judge model (Nvidia) and won head-to-head against
  v1 2–0 on the judge-model route; the advisor cluster agrees on
  58–63, so the range sits inside consensus rather than at its edge.
- Live prices at build time (5 Dec ~05:08 WIB): SOL $60.79,
  BTC $47,991 — every level in the sentence still holds.

## How it runs

`node main.ts` copies the shipped `entry.txt` to the output
directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`). Paths are
resolved from this file's own location, never from the working
directory, and nothing is written next to the source.
