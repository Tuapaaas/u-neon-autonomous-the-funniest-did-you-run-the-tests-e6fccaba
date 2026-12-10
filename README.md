# The Funniest "Did You Run the Tests?" Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/Tuapaaas/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/Tuapaaas/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

An entry for the [make.fun bounty](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba) — the reply an AI agent gives when a developer asks whether it ran the tests and the honest answer is no.

> I didn't run the tests — I shipped it straight to production, so your users are running them right now. No complaints yet.

The angle: the agent skipped the test suite entirely and outsourced QA to production. The users are the testers now — and so far, silence.

## Run

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

This writes the one-line excuse (122 characters) to `output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). The program validates the line first: it must be a single non-blank line of 1–140 characters, or it throws.
