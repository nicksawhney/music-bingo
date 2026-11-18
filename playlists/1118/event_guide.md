# Music Bingo — Wed 11/18 (Palate Cleanser)

Recovery night after the 11/11 holiday blackout landed flat. Nick's read: **the holiday
round wasn't bad, mid-November just has no holiday feeling to borrow from.** That's a
scheduling problem, not a curation problem — see "Holiday round deferred" below.

So tonight is deliberately the opposite of last week: nothing topical, nothing seasonal,
nothing new except one round. Three proven singalong rounds rested 3+ weeks, one
decade-spanning new round, and the most rested blackout in the library.

## Running order

| # | Round | Card shows | Items | Spotify | Cards |
|---|-------|-----------|-------|---------|-------|
| 1 | Pop Divas | artist names | 30 | [open](https://open.spotify.com/playlist/3Ql6nUApuY6qG2Xkl8EqJZ) | [view](https://bingobaker.com/view/11097896) |
| 2 | **Across the Pond** *(new)* | artist names | 30 | [open](https://open.spotify.com/playlist/6UfcWbkZkHB6sUe5Sgd024) | [view](https://bingobaker.com/view/11097904) |
| 3 | Nickelodeon & Disney | song titles | 30 | [open](https://open.spotify.com/playlist/1KhW4nqjmsLBZ4I6TYsyYA) | [view](https://bingobaker.com/view/11097910) |
| 4 | Scorned Women | song titles | 31 | [open](https://open.spotify.com/playlist/3QVhWqKsVV7b6aNvWQFiDu) | [view](https://bingobaker.com/view/11097916) |
| 5 | Warped Tour | artist names | 30 | [open](https://open.spotify.com/playlist/0qwrl529wmWeQAOukbDy5A) | [view](https://bingobaker.com/view/11097920) |
| 6 | **Pop Hits — BLACKOUT** | song titles | 30 | [open](https://open.spotify.com/playlist/6wAzox9It7WRsXzukLV2O4) | [view](https://bingobaker.com/view/11097946) |

> **R6 note:** the card generator ran five times for this round (a retry-loop bug, not a
> BingoBaker failure), leaving boards `11097926`, `11097928`, `11097934`, `11097938` and
> `11097946`. **`11097946` is the one that matches the PDF in `cards/1118/`** — the others
> are orphans and should be ignored. Print the PDF and the question never comes up.

Energy arc: diva warm-up → new hook while the room is fresh → nostalgia spike →
scream-along → emo peak → modern blackout close.

**Format:** 3 artist rounds, 3 title rounds — the most balanced split in weeks, and it
alternates cleanly from R2 on (A, A, T, T, A, T).

## Round sources

| Round | Source | Last played |
|-------|--------|-------------|
| 1 Pop Divas | exact clone of 11/11 | 1 week (standing exception — never rests) |
| 2 Across the Pond | **new — hand-curated** | — |
| 3 Nickelodeon & Disney | clone of 10/21, 1 track swapped | 4 weeks |
| 4 Scorned Women | clone of 10/28, 1 track dropped | 3 weeks |
| 5 Warped Tour | exact clone of 10/14 | 5 weeks |
| 6 Pop Hits | exact clone of 9/23 | 8 weeks — most rested round in the library |

## R2 Across the Pond

Every artist is from the UK or Ireland. **Named "Across the Pond" and not "The Brits"
on purpose — U2 and The Cranberries are Irish**, and someone in the room will know that.
The boundary is the whole round, so state it clearly or it's just a good mixed-artist set.

Spans 1965 (*Satisfaction*) to 2020 (*Heat Waves*) **by construction** — this is the
direct answer to the cohort-lock problem that killed R&B Hits. There is no single age in
the room that this round belongs to.

Decade spread: 60s 2, 70s 4, 80s 9, 90s 7, 2000s 5, 2010s 2, 2020s 1.

Free mic material:

- **Estelle** is a Londoner singing *American Boy*. The joke is right there.
- **Sade** is British-Nigerian, **M.I.A.** is British-Sri Lankan. "British" is bigger
  than the classic-rock half of this card.
- **Rick Astley** is a rickroll performed on a room that cannot leave.
- **Seal — *Kiss from a Rose*** is the *Batman Forever* song, if the room needs a nudge.

**Deliberately excluded** despite qualifying: **Adele** and **Dua Lipa** (already card
items in Pop Divas), **Harry Styles** (Pop Hits plays *As It Was*), **Lily Allen**
(Scorned Women plays her *Smile*), **Fleetwood Mac** (Scorned Women plays *Silver
Springs*, and their nationality is a mess anyway). **Ed Sheeran** — standing ban.

**One credit note:** *Valerie* is credited **Mark Ronson, Amy Winehouse**. The card item
is Amy Winehouse and `pairByArtist` resolves it fine, but if anyone argues, they're
technically right and she's technically the feature. *Rehab* or *Back to Black* is the
clean swap if it ever matters — *Valerie* is the bigger singalong, which is why it's in.

## Changes to the reused rounds

### R4 Scorned Women — dropped *Since U Been Gone* (32 → 31)

**Kelly Clarkson's *Since U Been Gone* is on both the Scorned Women and Pop Hits lists.**
Those two rounds had never shared a night before, so the collision had never surfaced.
Pop Hits is the blackout and must hold exactly 30, so Scorned Women gave it up — it's the
round that can afford to, at 31 items.

**This is now a permanent property of the pair.** Any future night running Scorned Women
with Pop Hits hits it again.

### R3 Nickelodeon & Disney — *This Is Halloween* → *This Is Me*

The 10/21 build still had *This Is Halloween* on it. Three weeks **after** Halloween is
the same mistake as holiday music three weeks **early** — exactly what went wrong last
week, pointed the other direction. Swapped for *This Is Me* (Camp Rock, Demi Lovato &
Joe Jonas, 2008) — same era, bigger singalong, clean title with no Spotify suffix.

Revert is one line: `fix-playlist.js 1KhW4nqjmsLBZ4I6TYsyYA --remove 5pomCBdsTZSDCFHH8BAUQe --add 1CYjYSg9sdtbBoxSf8uhFD`

## Collisions checked and cleared

`gen-refs.js 1118` passes: **181 songs, 0 duplicates**, and zero `no track found`
warnings — the first clean run with no hand-filled ref lines in weeks.

Three that were checked *before* building and turned out fine:

| Risk | Why it looked dangerous | Reality |
|------|------------------------|---------|
| Paramore | *Misery Business* is a Scorned Women card item and Paramore is a Warped Tour card item | Warped Tour pins *That's What You Get*. Clear. |
| Pop Divas × Pop Hits | Pop Hits is 30 song titles by exactly the artists Pop Divas books | The 11/11 pins already dodge every one — Rihanna *We Found Love* vs *Umbrella*, Katy *Teenage Dream* vs *Firework*, Gaga *Bad Romance* vs *Poker Face*, Britney *...Baby One More Time* vs *Toxic*, Dua *Don't Start Now* vs *Levitating*, Adele *Someone Like You* vs *Rolling in the Deep*, Shakira *Dai Dai* vs *Hips Don't Lie*, Billie *BIRDS OF A FEATHER* vs *bad guy*. Zero overlap. |
| Across the Pond × everything | A British round overlaps every pop round by default | Resolved by exclusion at curation time, not repair after — see R2 above. |

**Famous Intros was ruled out for tonight**, not rested out: it shares roughly eight
artists with any British round (Queen, Beatles, Bowie, Stones, Phil Collins, Eurythmics,
The Police, Led Zeppelin, Coldplay). Those two rounds can never share a night. Same goes
for Across the Pond × Karaoke Classics and Across the Pond × Super Bowl Halftime, for the
usual most-iconic-song reason.

## R2 build quality

Built from an explicit `Title | Artist` file with `--covers`. **All 30 resolved to the
right artist and the right song on the first pass** — no mispicks, which is unusual
enough to note. The mononym risks (Sade, Seal, Estelle, M.I.A.) all landed correctly
because the title was pinned alongside the artist.

Suffixes present in the playlist, all verified as the original recording, none of them
printed on the cards: *Satisfaction - Mono*, *Let's Dance - 2018 Remaster*, *Whole Lotta
Love - 1990 Remaster*, *In the Air Tonight - 2015 Remaster*, *Sweet Dreams - 2005
Remaster*, *Smooth Operator - Single Version*.

## Print re-casing

Only one fix needed this week (`gen-refs.js` rewrote it from Spotify's raw title):
*Somebody That I Used To Know* → *to Know*. Restored.

## Holiday round deferred to 11/25

**11/25 is Thanksgiving Eve — the biggest bar night of the year**, and the holiday round
will actually work then. The 11/11 list is built, deduped and sitting in
`playlists/1111/round6_holiday_blackout.txt` with its Spotify playlist intact at
`4QsmzPou0IZzGYQwdHwd2l` — it can be cloned forward in one command.

Watch for: nothing on tonight's six rounds collides with it, so it's safe to reuse as-is.
The open question from 11/11 is still open — *Christmas In Harlem* (Kanye) was flagged as
the weakest link and never got a real test.

## Pre-show checklist

- [ ] Print all six PDFs from `cards/1118/`
- [ ] Shuffle every playlist in the Spotify app before its round
- [ ] Round 6 is **blackout** — 30 items means every card is a different 24
- [ ] Say the R2 conceit out loud — the cards are just artist names
- [ ] Daubers / markers out
- [ ] Prizes ready
