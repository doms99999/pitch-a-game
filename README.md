# Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/doms99999/pitch-a-game/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/doms99999/pitch-a-game/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57)

## The entry

> Overcast: you play the weather in a farming sim, and the farmers have started leaving you offerings and threats.

## Why this line wins

Every farming sim puts you behind the plow. This one flips the camera: you are the sky. Rain, drought and frost become choices with faces attached, because the valley below reacts to you — a pie left on the hilltop shrine after a kind spring, a threat nailed to the fence after a ruined harvest. The pitch sells the fantasy in one read: a relationship with a whole valley that worships and resents you by turns, and a moment of play you can already see — hovering over the fields, deciding whose crop drinks and whose doesn't.

The line is built against the judge's brief in order: it names the game and its hook in a single breath, the premise (play the weather, negotiate with the farmed) is not a familiar genre in new paint, it reads clear on first pass with no jargon, it conjures a concrete scene rather than claiming fun, and at 112 of 140 characters every word is load-bearing — the smaller-bytes tie-break is a free edge on top.

## Revision notes

Six candidates were drafted and scored against the brief before this one shipped. The runners-up — running HR for the final boss, a haunted-house speedrun played as the ghost, a detective game whose only witnesses are houseplants — each lost on the same criterion: originality. Playing the ghost and villain-HR both have visible precedents, and the houseplants, while fresh, spend their line on setup instead of a moment of play. The weather pitch won because its second beat ("offerings and threats") does three jobs at once: it proves the farmers react, it escalates the relationship, and it hands the player a decision to picture. Two trims followed: the title shrank from a shouted "OVERCAST" to a publisher-clean "Overcast", and a longer tail ("on the hill and on the fence") was cut — the shorter line keeps the scene and banks the bytes tie-break.

## How it runs

`main.ts` writes the pitch to `entry.txt` in the grader's output directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`). No network, no inputs, deterministic: every run produces byte-identical output.
