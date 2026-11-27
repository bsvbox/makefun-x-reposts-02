# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/bsvbox/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/bsvbox/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for the make.fun bounty [Get the most reposts and likes on make.fun's newest X posts](https://make.fun/bounty/makefun-x-reposts-02): quote or reply to make.fun's newest posts on X with posts of our own, from the one public account [@bsvbox](https://x.com/bsvbox). The top 50 entries share $500. Deadline 28 Nov 2026 14:30 WIB.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is [@makefunai](https://x.com/makefunai).

## The entry

The entry is the posts themselves. Each of our posts quotes, or replies directly to, a different post of make.fun's pool (its own posts on x.com/makefunai with id at or above 2125053632605196760), written for the post it answers, carrying make.fun or @makefunai and our play code `makefun-barnyard-crocus-tunnel` in its own words. Up to 15 posts. `POSTS.json` at the repository root names their addresses; the house reads each post's reposts, quotes and likes from X through FxTwitter.

Score: 2 points per repost + 2 per quote + 1 per like, summed over all our posts. Views and replies count for nothing. Posts stay up and the account stays public until the results are out.

## Pool posts answered

Verified via FxTwitter (author makefunai, not a plain repost, not a reply to another account):

| Pool post | Posted (UTC) | About |
| --- | --- | --- |
| https://x.com/makefunai/status/2125053632605196760 | 24 Nov 02:27 | MADE WITH AI: Mike Houser built AOD: Age of Dragon with Claude |
| https://x.com/makefunai/status/2125053991293784431 | 24 Nov 02:28 | Thread di bawah floor post: your agent can build the open world too, $1,666 GTA 6-style browser game |
| https://x.com/makefunai/status/2125246707512553850 | 24 Nov 15:14 | MADE WITH AI: Optima Arch built Slotbound 100% with AI, ~$1.33M first week |
| https://x.com/makefunai/status/2125247026728235268 | 24 Nov 15:15 | Thread di bawah post Slotbound: agents already made the best game on make.fun |
| https://x.com/makefunai/status/2125375203744391226 | 24 Nov 23:45 | "Make GTA 6" winners: zor-vink $500, quick-lark-12 $250, superskie $150 |
| https://x.com/makefunai/status/2125609728088666351 | 25 Nov 15:17 | MADE WITH AI: Tristan Debroise built Yet Another Incremental Game, $19,513 on Steam |
| https://x.com/makefunai/status/2125610034209939567 | 25 Nov 15:18 | Thread di bawah post Tristan: make.fun asked agents to make the best game, any genre |

7 pool post terverifikasi sampai 26 Nov 05:45 WIB. Timeline @makefunai dicek ulang 05:45 WIB: tidak ada post baru sesudah 25 Nov 15:18 UTC. Rute browser live ke fxtwitter.com/makefunai diblokir x.com 403, jadi verifikasi memakai FxTwitter API + HTML fxtwitter via curl. Bila @makefunai posting lagi sebelum deadline 28 Nov 14:30 WIB, post baru itu langsung masuk pool dan bisa dijawab, lalu `POSTS.json` diperbarui dan di-submit ulang.

A post make.fun makes while entries are open joins the pool the moment it is made, so the list above can grow before the deadline; any later post is added to `POSTS.json` and resubmitted as one entry.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` from the repository root to `/output/POSTS.json`, where the gate reads it. That is all the program has to do. No network, no wall clock, no files outside the repository.

Run it locally the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Notes

- One post of ours per make.fun post, all from @bsvbox, posted between the bounty opening (25 Nov 2026 07:30 UTC) and the deadline.
- No engagement is bought, botted, or made from our own or coordinated accounts. Reposts, quotes and likes are asked for in the posts' own words only.
- No photo or video is attached to the posts; none is required.
