---
name: feedback-sync-memory-each-round
description: At the start of every bingo planning session, update memory from the latest git commits before proposing a lineup
metadata:
  type: feedback
---

Each time a bingo night is planned, read the commits since the last event (messages, event
guide, memory diffs) and correct any memory they contradict, before proposing rounds.

**Why:** Nick asked for this on 2026-12-22 ("should do this every round"). That day's check found
the 12/16 lineup, the VM/Mac setup and the R&B Hits verdict all out of date in memory.

**How to apply:** compare `git log` and the latest `playlists/<date>/event_guide.md` with these
files, fix what's stale, then run `./.claude/memory/restore-memory.sh --save` so the repo copy
matches. It only copies, so remove deleted memories from `.claude/memory/` by hand.
This is step 0 of the `/bingo-night` command.
Related: [[feedback-rotate-rounds]], [[feedback-round-energy]].
