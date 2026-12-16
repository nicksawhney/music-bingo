# Music Bingo — Wed 12/16 (Stars Do Christmas / Grand Theft Auto VI)

Nick's first night hosting since 11/18, after a two-week hiatus. Nine days before
Christmas: one holiday round, and only one — the blackout is deliberately not seasonal.

## Running order

| # | Round | Card shows | Items | Spotify | Cards |
|---|-------|-----------|-------|---------|-------|
| 1 | Pop Divas | artist names | 30 | [open](https://open.spotify.com/playlist/2WTp4oPYeUNgeMzPRYh51P) | [view](https://bingobaker.com/view/11215744) |
| 2 | **Grand Theft Auto VI** *(new)* | song titles | 30 | [open](https://open.spotify.com/playlist/4ay3P2whXRLBR3J83AI1wC) | [view](https://bingobaker.com/view/11215918) |
| 3 | **Stars Do Christmas** *(new)* | artist names | 30 | [open](https://open.spotify.com/playlist/4lrTd1FVUF8Qla5R61Wn9X) | [view](https://bingobaker.com/view/11215756) |
| 4 | Scorned Women | song titles | 31 | [open](https://open.spotify.com/playlist/552R4u0nBGcuk9zjFimXE6) | [view](https://bingobaker.com/view/11215760) |
| 5 | NYC Anthems | artist names | 28 | [open](https://open.spotify.com/playlist/1U8121NbrwRiBQVnNd3kYr) | [view](https://bingobaker.com/view/11215764) |
| 6 | **Soft Rock — BLACKOUT** | song titles | 30 | [open](https://open.spotify.com/playlist/0JZmmQ8ykpyik1tZN28Puc) | [view](https://bingobaker.com/view/11215768) |

Round 2 was swapped from Nickelodeon & Disney to Grand Theft Auto VI after the first build.
Its old Spotify playlist couldn't be deleted (dev-mode 403) and is renamed
**"[12/16 Bingo] UNUSED - do not play (Nickelodeon & Disney)"** — delete it in the app.
Its BingoBaker board `11215754` is unused; the PDF was removed.

## Round sources

| Round | Source | Last played |
|-------|--------|-------------|
| 1 Pop Divas | 11/18 reference; **Taylor Swift → *New Romantics*** (Nick's girlfriend's pick) | 4 weeks |
| 2 Grand Theft Auto VI | **new — from the game's real radio tracklists** | — |
| 3 Stars Do Christmas | **new — hand-curated** | — |
| 4 Scorned Women | exact clone of 11/18 (31 items) | 4 weeks |
| 5 NYC Anthems | exact clone of 8/19; card item "Fil Straughan" dropped (it never had a track) | 4 months |
| 6 Soft Rock blackout | exact clone of the 10/14 version (has *You and Me*) | 9 weeks |

## R2 Grand Theft Auto VI

Songs that play on the in-game radio of GTA VI (released 2026-11-19). Every pick was
confirmed on two independent fan tracklists — gtaboss.gg (per-station pages) and
KeenGamer's full soundtrack guide — not reconstructed from the game's vibe.

Spread by station: Flash FM 14 (pop), Honey FM 3 (R&B), Dirty South Classics 1, VCRR 1,
Vice City FM 4 (80s), V-Rock 3, Emotion 98.3 4 (power ballads).

Nick's calls: *Run Away with Me* was the seed; *Creep* (TLC) swapped for *Feels*; V-Rock
trimmed to the instantly-known three; Emotion 98.3 raided for its biggest ballads.
Excluded because they'd play twice tonight: *good 4 u*, *Hit 'Em Up Style* (Scorned
Women), *Unwritten* (Soft Rock), *Dior* (NYC Anthems).

Version fixes: *Pour Some Sugar on Me* → the *Hysteria* original (search gave the 5:37
extended); *Money for Nothing* → the 4:08 single edit (search gave the 8:26 album cut).

Bench (all confirmed in-game): *Against All Odds*, *Hard to Say I'm Sorry*, *All by Myself*,
*Drive*, *Break Free*, *Adventure of a Lifetime*, *Bad and Boujee*, *Mo Bamba*, *Hot Together*
(second trailer), *Love Is a Long Road* (first trailer), *Take Me Home Tonight*.

## R3 Stars Do Christmas

Card shows an artist famous for **non**-Christmas music; the song is their Christmas record.
Players hear a Christmas song and place the voice. Say the conceit out loud — "yes,
Blink-182 has one" is half the fun.

Seven names also appear on the Pop Divas card (Mariah, Ariana, Taylor, Britney, Madonna,
Katy, Whitney) and two on Scorned Women (Sabrina Carpenter, Destiny's Child) — always a
different song. Worth a warning at the top of R3: "you've seen these names before."

Weakest links: Katy Perry (*Cozy Little Christmas*), Gwen Stefani (*You Make It Feel Like
Christmas*), Destiny's Child (*8 Days of Christmas*). Nick kept them over the crooner swap
(Nat King Cole / Dean Martin / Bing Crosby). If they die in the room, that's the swap next year.

## Rounds considered and dropped

- **Duets** — redrafted twice tonight (easier pairings, early-2000s rapper + singer hits,
  Nick's picks *Best Part*, *APT.*, *Promiscuous*, *Empire State of Mind*). Nick: "I don't
  think this is working." Dropped for NYC Anthems.
- **Nickelodeon & Disney** — built and printed, then swapped for Grand Theft Auto VI.
- **Karaoke Classics** — would have been its 5th run; shares 3 songs with Duets.
- **Christmas Canon blackout** — Nick wanted only one holiday round.

## Dedupe

`gen-refs.js 1216`: **179 songs, 0 duplicates.**

Fixes made during build:
- R3 *What Christmas Means to Me*: `--covers` picked John Legend's cover (feat. Stevie
  Wonder) even though the pre-build search ranked Stevie's original first. Repaired with
  `fix-playlist.js`.
- R1 Beyonce / Celine Dion missed the reference on accents; Celine pinned back to
  *It's All Coming Back to Me Now* (search wanted *My Heart Will Go On*).
- R6 card text: `gen-refs.js` rewrote three items with Spotify's casing ("Wake Me up",
  "You And Me", curly apostrophe); restored to the 10/14 spellings.
