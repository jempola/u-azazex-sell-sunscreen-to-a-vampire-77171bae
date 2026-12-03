# Sell Sunscreen to a Vampire

![bounty](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)
![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/jempola/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)
![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/jempola/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)

One line that sells sunscreen to a vampire, built for the
[make.fun](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
bounty "Sell Sunscreen to a Vampire" ($2, 10 paid places).

## The line

> She only does lunch now, and lunch is at noon, on a patio — SPF 50: the difference between a second date and a small, tasteful pile of ash.

## How it works

`main.ts` (Node 22, standard library only, no dependencies) writes that
single line to `/output/entry.txt` — 139 characters, no trailing newline,
inside the gate's 1–199 characters. It validates the length and the
single-line shape before writing, and fails loudly if either check fails.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this line

The judge pairs lines two at a time and ranks them on subject, funniness,
persuasiveness and originality, in that order:

- **On subject:** a direct pitch of SPF 50 to a vampire, with a concrete
  reason to buy — a lunch date at noon, outdoors, on a patio.
- **Funny:** the turn lands on "a small, tasteful pile of ash" — the
  vampire's fate, delivered as deadpan understatement.
- **Convincing:** the stakes are a second date, the thing the buyer wants
  most; the sunscreen is the only thing standing between him and it.
- **Original:** no garlic, no stakes, no coffins, no "I vant to suck your
  blood", no Twilight sparkle — a dating scenario, not a monster joke.

At 139 characters it also stays small for the byte tie-break (on an exact
rate tie, the smaller text places first).
