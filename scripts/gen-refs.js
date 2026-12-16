// Generate card-item .txt and _spotify_ref.txt files from built playlists, and
// run the night-wide duplicate check.
//
// For title rounds the card item is the cleaned track name (Spotify's raw
// names carry "- 2015 Remaster" / "(feat. X)" / "- From \"Grease\"" suffixes
// that look terrible on a bingo card), but an existing hand-typed spelling of
// the same title is kept. For artist rounds the card item is the artist name
// straight from the round's .txt file.
//
// Usage: node scripts/gen-refs.js <event-date>   e.g. 1216

const fs = require('fs');
const path = require('path');
const { loadConfig, refreshIfNeeded, getPlaylistTracks, norm } = require('./spotify');

// Each event gets a rounds.json manifest next to its .txt files:
//   { "rounds": [ { "file": "...", "id": "...", "format": "artists|titles" } ],
//     "acceptedDupes": ["jolene — dolly parton"] }
// acceptedDupes whitelists a song that is deliberately played twice in one
// night (8/26 ran "Jolene" in both the Dolly memorial and Famous Intros).
const EVENT = process.argv[2];
if (!EVENT) {
  console.error('Usage: node scripts/gen-refs.js <event-date>   e.g. 1216');
  process.exit(1);
}
const EVENT_DIR = path.join(__dirname, '../playlists', EVENT);
const manifest = JSON.parse(fs.readFileSync(path.join(EVENT_DIR, 'rounds.json'), 'utf8'));
const ROUNDS = manifest.rounds;
const ACCEPTED_DUPES = new Set(manifest.acceptedDupes || []);

// Strip version/feature cruft, but keep meaningful parentheses like
// "Leave (Get Out)" or "(I've Had) The Time Of My Life". Curly apostrophes are
// straightened so they match hand-typed card text.
function cleanTitle(name) {
  return name
    .replace(/\s*-\s.*$/, '')
    .replace(/\s*\((feat\.|featuring|with|From|from)[^)]*\)/gi, '')
    .replace(/\s*\(Theme from[^)]*\)/gi, '')
    .replace(/[\u2018\u2019]/g, "'")
    .trim();
}

async function tracksOf(config, playlistId) {
  const tracks = await getPlaylistTracks(config, playlistId);
  return tracks.map(t => ({ name: t.name, primary: t.artists[0], artists: t.artists.join(', ') }));
}

// Artist names compare without a leading "The": the card says "The Pretenders",
// Spotify says "Pretenders"; the card says "The Black Eyed Peas", Spotify doesn't.
const normArtist = s => norm(s).replace(/^the/, '');

// Artist rounds: pair each card item to the track that artist actually performs.
// Index pairing is WRONG here — build-artist-round appends search-matched tracks
// after the reference-matched ones, so playlist order != .txt order.
function pairByArtist(cardItems, tracks) {
  const remaining = tracks.slice();
  return cardItems.map(item => {
    const want = normArtist(item);
    const i = remaining.findIndex(t => t.artists.split(', ').some(a => normArtist(a) === want));
    const j = i > -1 ? i : remaining.findIndex(t => norm(t.artists).includes(want));
    if (j === -1) return null;
    return remaining.splice(j, 1)[0];
  });
}

// Title rounds: keep the existing card spelling when it names the same song as
// Spotify's title. Two cases:
//   - same title apart from case/accents/punctuation: Spotify's casing is often
//     worse than the hand-typed card ("Wake Me up When September Ends", "You And Me")
//   - a deliberate shortening: the card says "Let It Snow" for Spotify's
//     "Let It Snow! Let It Snow! Let It Snow!", or "The Christmas Song" for
//     "The Christmas Song (Merry Christmas To You)"
// Each existing item is used at most once.
function titleCardItems(txtPath, tracks) {
  const unused = fs.existsSync(txtPath)
    ? fs.readFileSync(txtPath, 'utf8').split('\n').map(s => s.trim()).filter(Boolean)
    : [];
  const hadExisting = unused.length > 0;
  const take = i => unused.splice(i, 1)[0];
  return tracks.map(t => {
    const cleaned = cleanTitle(t.name);
    const n = norm(cleaned);
    let i = unused.findIndex(item => norm(item) === n);
    if (i > -1) return take(i);
    // longest existing item that Spotify's title starts with
    let best = -1;
    unused.forEach((item, k) => {
      const m = norm(item);
      if (m.length >= 4 && n.startsWith(m) && (best === -1 || m.length > norm(unused[best]).length)) best = k;
    });
    if (best > -1) return take(best);
    if (hadExisting) console.log(`   card item taken from Spotify: "${cleaned}"`);
    return cleaned;
  });
}

(async () => {
  const config = await refreshIfNeeded(loadConfig());
  const allSongs = [];

  for (const r of ROUNDS) {
    const txtPath = path.join(EVENT_DIR, `${r.file}.txt`);
    const refPath = path.join(EVENT_DIR, `${r.file}_spotify_ref.txt`);
    const tracks = await tracksOf(config, r.id);

    let cardItems, paired;
    if (r.format === 'artists') {
      cardItems = fs.readFileSync(txtPath, 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
      paired = pairByArtist(cardItems, tracks);
    } else {
      // Title rounds: card items follow playlist order, so position pairing is safe.
      cardItems = titleCardItems(txtPath, tracks);
      paired = tracks;
      fs.writeFileSync(txtPath, cardItems.join('\n') + '\n', 'utf8');
    }

    if (cardItems.length !== tracks.length) {
      console.error(`!! ${r.file}: ${cardItems.length} card items vs ${tracks.length} tracks — MISMATCH`);
    }
    paired.forEach((t, i) => {
      if (!t) console.error(`!! ${r.file}: no track found for card item "${cardItems[i]}"`);
    });

    const lines = cardItems.map((item, i) =>
      paired[i] ? `${item} | ${paired[i].name} — ${paired[i].artists}` : `${item} | !! UNMATCHED`);
    fs.writeFileSync(refPath, lines.join('\n') + '\n', 'utf8');
    console.log(`${r.file}: ${tracks.length} items`);

    tracks.forEach(track => allSongs.push({ round: r.file, track }));
  }

  // Night-wide duplicate check. The same song must never play twice, even as a
  // different version ("Crazy In Love" vs "Crazy In Love - Remastered"), so the
  // key is the cleaned title + primary artist, not the raw Spotify name.
  // A shared title by a *different* artist is only a note: usually an
  // unrelated song or a deliberate cover, occasionally a real collision.
  const songKey = t => `${norm(cleanTitle(t.name))}|${norm(t.primary)}`;
  const isAccepted = t =>
    ACCEPTED_DUPES.has(`${t.name} — ${t.artists}`.toLowerCase())
    || ACCEPTED_DUPES.has(`${cleanTitle(t.name)} — ${t.primary}`.toLowerCase());

  const seen = new Map();
  const titles = new Map();
  let dupes = 0;
  for (const { round, track } of allSongs) {
    const label = `${track.name} — ${track.artists}`;
    const key = songKey(track);
    if (seen.has(key)) {
      if (isAccepted(track)) {
        console.log(`   (accepted repeat: "${label}" — ${seen.get(key)} and ${round})`);
      } else {
        console.error(`\n!! DUPLICATE: "${label}"\n     ${seen.get(key)} and ${round}`);
        dupes++;
      }
      continue;
    }
    seen.set(key, round);

    const title = norm(cleanTitle(track.name));
    const prior = titles.get(title);
    if (prior) {
      console.log(`   note: "${cleanTitle(track.name)}" twice — ${prior.label} (${prior.round}) and ${label} (${round}). Check it's meant to.`);
    } else {
      titles.set(title, { round, label });
    }
  }
  console.log(`\n${allSongs.length} songs across the night, ${dupes} duplicate(s).`);
})().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
