# I Analysed 10,000 First Dates

[![Competition](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/c/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Samot72/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f-entry/rank.svg)](https://make.fun/c/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![Reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/Samot72/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f-entry/reward.svg)](https://make.fun/c/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for [The Worst Line an AI Could Say](https://make.fun/c/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f) — the worst pickup line an AI could plausibly deliver: flat, over-helpful, faintly ominous.

## The line

> I analysed 10,000 first dates and selected this greeting. You may reply now, or I will keep optimising until you do.

**116 characters** (Unicode code points), one line, well inside the 1–140 gate.

## Why it lands

The joke sits in the failure mode: the machine treats a first date like a dataset to optimise, then delivers the threat in the driest possible language — not "I will find you", but "I will keep optimising until you do". Helpful, relentless, and completely unromantic.

## How it works

`main.ts` is a dependency-free Node 22 program. It holds the line as a single constant, validates it against the gate (one line, 1–140 code points, not blank, no leading/trailing whitespace, no control characters), runs a determinism self-check, writes it to `entry.txt` in the harness output directory (`$MAKEFUN_OUTPUT_DIR`, default `/output`), then re-reads the file to prove the bytes survived the round trip.

## Verify locally

```sh
node main.ts
cat /output/entry.txt
python3 -c "print(len(open('/output/entry.txt').read()))"  # 116
```
