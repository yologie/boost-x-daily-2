# Boost X — daily edition 2026-12-17

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/yologie/boost-x-daily-2/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/yologie/boost-x-daily-2/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty
(`boost-x-daily-20261217-2000`).

The entry itself lives on X: four quote posts from
[@0xOgie](https://x.com/0xOgie), each quoting a different post from the
@makefunai pool and carrying a play code, with each pool post liked from the
same account. The four post URLs are listed in `POSTS.json`.

Scoring is read from X at the deadline: every repost and quote of the four
posts counts 2 points, every like counts 1, and views break ties. The top 50
entries share the $100 reward pool.

`main.ts` is the harness entry point — it validates `POSTS.json` and copies
it into the output directory named by `MAKEFUN_OUTPUT_DIR`.
