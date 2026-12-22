# Plan a Music Bingo Night

Help the user plan a complete music bingo night — from brainstorming rounds and songs to generating Spotify playlists and printable bingo cards.

## Argument

$ARGUMENTS — A description of the event: how many rounds, any themes, the vibe, the crowd, or anything else relevant. If blank, ask the user about their event.

## Steps

### 0. Update memory first

Before proposing any rounds, bring project memory up to date with what has happened since the
last event:

1. Read the recent commits (`git log`, with their messages and any `.claude/memory` changes)
   and the latest `playlists/{date}/event_guide.md`.
2. Correct any memory they contradict, and add what's missing, such as the last lineup and how
   its rounds landed. If the reactions aren't recorded anywhere, ask the user.
3. Run `./.claude/memory/restore-memory.sh --save` to copy memory into the repo. It only
   copies, so also remove any deleted memory from `.claude/memory/`.

Tell the user briefly what changed, then go on to step 1.

### 1. Plan the rounds

Work with the user to design their rounds. A typical night has 5-7 rounds. Consider:

- **Energy arc**: Start mellow, build to peak energy, end with a fast blackout round.
- **Variety**: Mix up song-title rounds vs artist-name rounds.
- **Crowd favorites**: Scorned Women, Pop Divas, Nickelodeon & Disney and NYC Anthems land reliably. Party Anthems and Guilty Pleasures fall flat with this crowd, and R&B Hits depends on who shows up, so use those only when the user asks for them.
- **Special rounds**: Covers (hear an unexpected voice, ID the original song), Famous Intros (blackout format), decades themes.
- **25-30 items per round** is the sweet spot for a 5x5 card with free space. Each card gets a random 24. **Blackout rounds MUST have exactly 30 items** — with only 24, every card is identical and everyone wins simultaneously. 30 items ensures each card gets a unique random subset of 24.

### 2. Curate the songs

For each round, brainstorm a song list of 25-30 items. These should be songs the crowd will *recognize* — singability and nostalgia matter more than obscurity. Present them as a numbered list for the user to review and swap out.

### 3. Create the playlist text files

Once the user approves a round's song list, write it to a text file in `playlists/`:

- One item per line (song titles OR artist names, depending on the round format)
- File naming: `playlists/{event_date}/round{N}_{theme}.txt` (e.g., `playlists/0415/round1_pop_divas.txt`)
- Create a `_spotify_ref.txt` alongside every round's `.txt`, covers or not. It records the exact song that plays for each card item, so the audio never drifts from the card. Format: `Card Item | Song Title — Artist`. For covers rounds use `Song Title | Cover Artist (original: Original Artist)`. For a new round, write it from the approved song list before building; `gen-refs.js` (step 4) refreshes it from the built playlist.

### 4. Build Spotify playlists

Use `node scripts/spotify.js` for **everything** Spotify — building, cloning, searching,
reading, and auth. **Never** use the Spotify MCP server, and never reach into
`~/spotify-mcp-server` (its `npm run auth` writes to a *different* config file than the
one this repo reads). All the tooling you need is in `scripts/spotify.js` and
`scripts/fix-playlist.js`.

The script auto-refreshes tokens from `spotify-config.json`. When a refresh token expires
or Spotify revokes it, **every** command dies up front with
`Token refresh failed: 400 ... invalid_grant`. Fix it with:

```bash
node scripts/spotify.js auth
```

This prints an authorize URL, catches the callback on `127.0.0.1:8888`, and writes fresh
tokens back to `spotify-config.json`. Run it in the background, read the URL from its
output, and give it to the user to open. Claude Code runs on the user's Mac, so the
callback lands directly — no tunnel. (Only if this ever runs on a remote machine again:
the user must first run `ssh -L 8888:127.0.0.1:8888 <host>` from their laptop.)

**Fresh machine?** `spotify-config.json` and `bingobaker-config.json` are gitignored and
won't come with a clone — recreate them from the `.example.json` files (Spotify needs
`clientId`, `clientSecret`, `redirectUri`; `auth` fills in the tokens). Run `npm install`
too. npm will hold back puppeteer's Chromium download; that's fine, `bingobaker.js` uses
the installed Chrome.

Use `--prefix` with the event date so playlists group together in the user's Spotify library (the Spotify API doesn't support folders).

```bash
# Build all playlists for the night with a date prefix
node scripts/spotify.js build-playlist "Round 1 - Pop Divas" playlists/{event_date}/round1_pop_divas.txt --prefix "MM/DD Bingo"
node scripts/spotify.js build-playlist "Round 2 - Covers" playlists/{event_date}/round2_covers.txt --covers --prefix "MM/DD Bingo"
node scripts/spotify.js build-playlist "Round 3 - Guilty Pleasures" playlists/{event_date}/round3_guilty_pleasures.txt --prefix "MM/DD Bingo"
```

This creates playlists named like `[04/15 Bingo] Round 1 - Pop Divas` and adds all the tracks automatically.

**New artist-name rounds**: build from the approved song list, not from bare artist names, because Spotify's artist search silently picks wrong songs. Write a `round{N}_{theme}_build.txt` with one `Song Title | Artist` per line, run `build-playlist` on it with `--covers`, and keep the artist names in the round's `.txt` for the cards.

**Reused artist-name rounds with changes**: use `build-artist-round`, which reuses exact track URIs from an existing reference playlist and searches by `artist:NAME` for anything the reference lacks:

```bash
# Dry-run: see proposed tracklist before building
node scripts/spotify.js build-artist-round playlists/{event_date}/round1_artists.txt \
  --reference <existing-playlist-url>

# Build for real once you've reviewed the output
node scripts/spotify.js build-artist-round playlists/{event_date}/round1_artists.txt \
  --reference <existing-playlist-url> \
  --build "Round 1 - Artist Round" --prefix "MM/DD Bingo"
```

The dry-run output marks each track as `[ref]` (reused from reference), `[search]` (new, auto-picked), or `[miss]` (not found). Search results show alternatives so you can verify the pick is right before committing.

**Dedupe the actual songs across the whole night — no song plays twice.** The auto-builder can map a collab to two different artists (e.g. "Yeah!" → both Lil Jon and Ludacris) or reuse the same hit for an artist that appears in two rounds (e.g. Beyoncé → "Crazy In Love" in both Pop Divas and R&B). It can also pick the wrong artist's song for a collab (e.g. Usher → "If I Ain't Got You", which is Alicia Keys' track). After dry-running every round, scan for (a) the same track played twice anywhere, and (b) a card item whose song is actually by a different artist. Fix each with `--override "Artist Name=trackId"`. Overrides win over the reference, so you can pin any artist's song even when it matched the reference. Look up track IDs with `node scripts/spotify.js search "song" --artist "name"`.

**Spotify write capabilities (verified 2026-08-19):**
- **Add tracks** — ✅ works (the script posts to the `/items` alias, not the blocked `/tracks`).
- **Reorder tracks** — ✅ works (`PUT /playlists/{id}/items`).
- **Remove tracks** — ✅ works via PUT-replace. `DELETE /tracks` is 403-blocked and `DELETE /items` is unreliable, so `scripts/fix-playlist.js` deletes by fetching the current URIs, dropping the unwanted ones, and PUT-replacing the full list on `/items` (order isn't preserved — fine, playlists are shuffled at play time).

```bash
# Remove a wrong pick (and optionally add the correct one) after building:
node scripts/fix-playlist.js <playlistId> --remove <trackId,...> [--add <trackId,...>]
```

Still prefer `--override` at build time to get picks right on the first pass. Use `fix-playlist.js` to repair a bad or duplicate pick after a playlist already exists, instead of rebuilding from scratch.

**Reusing a round from a previous week?** Use `clone-playlist` — it copies exact track
URIs, so obscure or ambiguous titles can't get mis-searched:

```bash
node scripts/spotify.js clone-playlist <source-playlist-id> "Round 3 - One-Hit Wonders" \
  --prefix "MM/DD Bingo" [--output playlists/{date}/roundN_theme.txt] [--ref playlists/{date}/roundN_theme_spotify_ref.txt]
```

`--output` writes song titles, so for an artist-name round leave it off and copy the source
week's card `.txt` instead.

**A guest is contributing a playlist?** Spotify's dev-mode app returns 403 on
`GET /playlists/{id}/tracks` and `/items` for playlists you don't own — following it into
your library doesn't help. Ask the user to duplicate it into their own account (open
playlist → Ctrl+A → right-click → Add to playlist → New playlist), then find it with
`node scripts/spotify.js my-playlists --search "name"`.

**Final dedupe gate**: after building every playlist, run a pass that pulls all tracks back
down and checks no song plays twice across the whole night. Write
`playlists/{event_date}/rounds.json` (copy the previous event's for the shape) and run
`node scripts/gen-refs.js {event_date}`. It flags the same song even as a different version
(remaster, live, single edit), notes any title shared by two different artists, writes every
`_spotify_ref.txt`, and fills title-round card `.txt` files from the playlists — stripping
Spotify's `- Remaster` / `(feat. X)` suffixes while keeping any existing hand-typed spelling
or deliberate shortening ("Let It Snow" for "Let It Snow! Let It Snow! Let It Snow!").
Accents, punctuation and a leading "The" are ignored when matching artists ("Celine Dion" =
"Céline Dion", "The Pretenders" = "Pretenders") — in `build-artist-round` references and
overrides too.

`build-playlist --covers` picks the result where the file's artist is the **primary**
artist. A line marked `⚠ ... CHECK THIS` means no such result existed and it fell back to a
feature or the top hit — fix those with `fix-playlist.js`.

**If the user already has a Spotify playlist**, export it to a text file instead:

```bash
node scripts/spotify.js get-playlist <playlist-url-or-id> --output playlists/{event_date}/round{N}_{theme}.txt
# For artist-name rounds:
node scripts/spotify.js get-playlist <playlist-url-or-id> --output playlists/{event_date}/round{N}_{theme}.txt --format artists
```

### 5. Generate bingo cards

Once the text files are ready, generate bingo cards for each round — **one at a time, never
in parallel or in a retry loop**. On failure the script says whether a board was already
created: "Nothing was created... Safe to rerun" means rerun that round once; "The board WAS
created" means don't rerun, or BingoBaker collects orphan boards. A title containing
"BLACKOUT" with fewer than 30 items is refused.

```bash
node scripts/bingobaker.js create "Round 1 - Pop Divas" playlists/{event_date}/round1_pop_divas.txt --date {event_date}
node scripts/bingobaker.js create "Round 2 - Covers" playlists/{event_date}/round2_covers.txt --date {event_date}
node scripts/bingobaker.js create "Round 3 - Guilty Pleasures" playlists/{event_date}/round3_guilty_pleasures.txt --date {event_date}
```

This creates PDFs in `cards/{event_date}/` with 40 unique cards per round (10 pages x 4 cards). Remind the user to print them.

### 6. Game night checklist

Wrap up with a checklist for the user:
- [ ] Print bingo cards for each round
- [ ] Shuffle each Spotify playlist before playing
- [ ] Optionally drag playlists into a folder in the Spotify app for organization
- [ ] Bring daubers/markers for players
- [ ] Have prizes ready for winners
- [ ] Remember: blackout rounds must have 30 items so each card is unique — never 24 or fewer
