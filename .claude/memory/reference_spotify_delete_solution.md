---
name: reference_spotify_delete_solution
description: How to delete/replace tracks in a bingo Spotify playlist despite dev-mode 403s
metadata: 
  node_type: memory
  type: reference
  originSessionId: 31da5170-cedf-4c23-8492-afc2941d93d3
  modified: 2026-09-16T22:23:16.080Z
---

Removing tracks from a playlist DOES work, despite the old note that it was blocked.

Spotify Development Mode restrictions on the bingo app:
- `DELETE /playlists/{id}/tracks` → 403 Forbidden (blocked)
- `DELETE /playlists/{id}/items` → unreliable ("No uris provided")
- `POST /playlists/{id}/items` → works (add tracks)
- `PUT /playlists/{id}/items` → works (reorder AND full replace)

Solution: delete by REPLACING. Fetch the playlist's current URIs (via
`GET /playlists/{id}`, since the `/tracks` sub-endpoint is also blocked), drop
the unwanted URIs, then `PUT /playlists/{id}/items` with the full desired uri
list (max 100 per PUT; append the remainder with POST). Order is not preserved,
which is fine — bingo playlists are shuffled at play time.

`scripts/fix-playlist.js` implements this:
`node scripts/fix-playlist.js <playlistId> --remove <id,...> [--add <id,...>]`
Verified working 2026-08-19. See [[reference_spotify_mcp]].

**Deleting a whole playlist:** conflicting evidence. `DELETE /playlists/{id}/followers` returned
200 on 2026-09-16, but the 12/16 event guide records a dev-mode 403 when removing the unused
Nickelodeon & Disney playlist, which was renamed "UNUSED - do not play" instead. Try it once; on
a 403, rename the playlist and ask Nick to delete it in the app.
Spotify has no true delete; unfollowing removes it from the library but the
playlist object survives at its URL, so it's recoverable by re-following.
Nick can't get playlist IDs out of the Spotify UI, so try the CLI first.
