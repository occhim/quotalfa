---
id: rsi-three-correct-uses-one-common-mistake
order: 37
title: "How to Use the RSI Indicator: Three Correct Uses and One Common Mistake"
description: "How the Relative Strength Index is calculated, three sound ways to use it in trading and the overbought mistake that costs traders the most."
date: "2026-12-18"
pillar: trading
coverAlt: "Abstract oscillating line moving between two horizontal bands on a dark grid"
---

The Relative Strength Index is one of the most widely used indicators in trading, and one of the most misread. It ships as a default on every charting platform, it appears in countless Expert Advisor templates, and the rule most people learn first, sell above 70 and buy below 30, is precisely the one that hurts most in trending markets. Understanding what the RSI actually measures is the fastest way to use it well. This guide covers the calculation, three uses that hold up, and the mistake worth eliminating.

## What the RSI measures

The RSI, introduced by J. Welles Wilder in 1978, compares the size of recent up moves with the size of recent down moves. It does not measure price level, value or fairness. It measures **momentum**: how one-sided recent price changes have been.

### The formula

**RS = Average gain over N periods / Average loss over N periods**

**RSI = 100 − 100 / (1 + RS)**

The default N is 14. Averages use Wilder's smoothing: **new average = (previous average × 13 + current value) / 14**.

Worked example: average gain 1.2, average loss 0.8. RS = 1.2 / 0.8 = 1.5. RSI = 100 − 100 / 2.5 = **60**.

The scale runs from 0 to 100. An RSI of 50 means average gains and losses were equal. An RSI of 80 means gains were four times larger than losses (RS = 4, so RSI = 100 − 100 / 5 = 80).

### What this implies

A high RSI tells you buyers have dominated the last 14 bars. It does not tell you the move is about to end. Strong trends produce strong momentum, and strong momentum keeps the RSI high for long periods. That single fact explains both the good uses and the common mistake.

## Use 1: Read the RSI in the context of the trend

The RSI behaves differently depending on the market regime, so first define the trend with an objective tool, for example price relative to a long [moving average](/en/blog/moving-averages-trading-what-they-do-and-dont).

| Regime | Typical RSI behaviour | How to read it |
| --- | --- | --- |
| Uptrend | Oscillates mostly in the upper half, dips often hold around 40-50 | High readings confirm strength, not exhaustion |
| Downtrend | Oscillates mostly in the lower half, rallies often stall around 50-60 | Low readings confirm weakness, not a bargain |
| Range | Swings across the full scale | 70 and 30 become more meaningful as edges |

The ranges above are observational guidelines, not fixed laws. The point is that the same RSI value carries a different meaning in each regime. Test the bands on your own market and timeframe before using them.

## Use 2: Time pullbacks inside a trend

In an established uptrend, a dip in the RSI toward the lower part of its usual band signals that short-term selling pressure has built up while the larger trend is still intact. That is a moment to look for an entry signal, not a signal by itself.

A structured approach:

1. Confirm the trend with your filter.
2. Wait for the RSI to pull back to the zone you defined from testing, for example 40-50 in an uptrend.
3. Enter only on a price trigger: a higher low, a break of a minor swing high, or a reversal candle at support.
4. Place the stop beyond the pullback low and size the trade from that distance.

This turns the RSI into a timing filter for a [pullback strategy](/en/blog/pullback-trading-how-to-enter-a-trend) rather than a stand-alone prediction.

## Use 3: Treat divergence as a warning, not a trigger

Bearish divergence occurs when price makes a higher high while the RSI makes a lower high. Bullish divergence is the mirror image. It shows that momentum is fading even though price is still extending.

Divergence is useful as a reason to:

- tighten a trailing stop or take partial profits on an existing position;
- avoid opening new trades in the direction of the trend for a while;
- pay closer attention to structure breaks.

It is a poor reason to open a counter-trend trade on its own. Divergences can repeat several times in a strong trend before any reversal occurs, and each one looks convincing in hindsight.

## The common mistake: shorting because the RSI is overbought

"Overbought" sounds like a sell signal, but mathematically an RSI above 70 only says that recent gains were at least 2.33 times larger than recent losses (RS = 7 / 3 ≈ 2.33). In a strong uptrend that condition can persist for weeks. Traders who sell every time the line crosses 70 end up fighting the trend repeatedly, taking many small losses and occasionally a large one.

The fix is simple:

- Never use an RSI threshold without a trend filter.
- In a trending market, use extremes to manage existing trades, not to open opposite ones.
- If you test an RSI rule, include realistic spread and commissions, and judge it on expectancy rather than on the win rate alone.

If you automate RSI rules in an Expert Advisor, remember that backtests and demo tests do not guarantee future results. If you trade CFDs, forex or other leveraged products, keep in mind that most retail accounts lose money.

## The bottom line

The RSI is a momentum gauge, not a reversal alarm. Read it in the context of the trend, use it to time pullbacks, and treat divergence as a cue to manage risk. Drop the reflex of selling simply because the line is above 70: in a trend, strength tends to stay strong longer than expected.

**Before relying on any RSI rule, enter its win rate, average win and average loss into the [trading expectancy calculator](/en/tools/trading-expectancy-calculator) and check whether the edge survives.**
