# Alarm Snooze — The Fifth Snooze Text

[![make.fun bounty](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/adzinsyariif/alarm-snooze-1220e/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/adzinsyariif/alarm-snooze-1220e/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)

One deadpan line from an alarm clock that has just been snoozed for the
fifth time. Last night's ambitious promise has lost to the blanket, the
9am meeting is getting the old you, and the cold floor is still under
negotiation. The program writes that single line (under 140 characters)
to `entry.txt` in the output directory.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`, creating the directory if needed.
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else instead:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

No dependencies; Node 22.18 or later runs the TypeScript directly.
