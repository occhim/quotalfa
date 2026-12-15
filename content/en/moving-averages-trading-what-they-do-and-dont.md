---
id: moving-averages-trading-what-they-do
order: 34
title: "Moving Averages in Trading: What They Are Good For and What They Are Not"
description: "How simple and exponential moving averages work, the lag they carry, what they do well in trading and the common mistakes to avoid."
date: "2026-12-15"
pillar: trading
coverAlt: "Abstract smooth curved line gliding through a field of jagged vertical strokes"
---

Moving averages are the first indicator most traders put on a chart and often the last one they truly understand. They appear in trend filters, crossover systems, trailing exits and the default settings of almost every trading platform and Expert Advisor template. That ubiquity is a reason to look at them carefully: a tool everyone uses is a tool whose limits are easy to forget. This guide explains how moving averages are built, what they genuinely help with, and where traders ask them to do a job they cannot do.

## How a moving average is calculated

A moving average replaces each price with the average of the last N prices. As a new bar closes, the oldest one drops out and the window moves forward.

### Simple moving average (SMA)

**SMA = (P1 + P2 + … + PN) / N**

Every bar in the window carries the same weight. Example with five daily closes of 100, 102, 101, 104 and 108: SMA(5) = 515 / 5 = 103.

### Exponential moving average (EMA)

**EMA today = Price × k + EMA yesterday × (1 − k), with k = 2 / (N + 1)**

For a 20-period EMA, k = 2 / 21 ≈ 0.095, so the latest close weighs about 9.5% and older prices fade gradually instead of dropping out all at once. The EMA reacts faster than an SMA of the same length, at the cost of reacting faster to noise as well.

## The lag is the price you pay

Averaging smooths noise, and smoothing always means delay. For an SMA the centre of the window sits **(N − 1) / 2 bars** in the past: about 10 bars for a 20-period average and about 100 bars for a 200-period one. You can check this yourself: the average describes where price was, on average, half a window ago.

This is not a flaw to be fixed with a clever setting. Shorter averages lag less but whipsaw more; longer averages are steadier but turn late. Every length is a trade-off between those two costs.

| Length | Typical use | Lag (SMA, bars) | Main weakness |
|---|---|---|---|
| 10–20 | Short-term momentum, trailing exits | 4.5–9.5 | Many false signals in ranges |
| 50 | Intermediate trend | 24.5 | Turns late after sharp reversals |
| 200 | Long-term regime filter | 99.5 | Very slow at major turning points |

## What moving averages are good for

### 1. Defining the trend objectively

A rule such as "only look for longs while price closes above its 200-period average" turns a vague opinion into something testable. It will not catch tops or bottoms, but it keeps you on the side of the dominant move. The [basic rules of trend following](/en/blog/trend-following-basic-rules) rely on exactly this kind of filter.

### 2. Summarising direction and slope

The slope of an average is often more useful than price crossing it. A flat average says the market is going nowhere; a steadily rising one confirms persistent buying. Many traders use the slope, not the cross, to decide whether to trade at all.

### 3. Framing pullbacks

In a healthy trend, price often retraces toward a short or medium average before resuming. The average does not act as a magical support line, but it gives a consistent reference zone. See [how to enter a trend with pullbacks](/en/blog/pullback-trading-how-to-enter-a-trend) for how to combine it with structure.

### 4. Trailing exits

Closing a position when price closes beyond an average is a simple, mechanical way to let winners run and exit once momentum fades. It is slow by design, which suits trend strategies.

## What moving averages are not good for

- **Predicting price.** An average is built entirely from past closes. It summarises; it does not forecast.
- **Sideways markets.** When price oscillates around a flat average, crossovers fire back and forth. Each signal costs spread, commission and a small loss. This is where most crossover systems give back their gains.
- **Precise support and resistance.** Price rarely stops exactly at the 50- or 200-period line. Treat it as an area, never as a level to place a tight stop behind.
- **Finding the "best" length.** Optimising the period on historical data almost always produces a setting that fitted the past. A 47-period average that beat the 50 in a backtest is noise, not an edge.

## Common mistakes

1. **Stacking many averages.** Five lines on a chart are not five confirmations; they are the same information computed five times.
2. **Ignoring the regime.** A crossover rule that works in trending periods will lose in ranges. Add a filter (slope, volatility, higher timeframe) or accept the drawdowns.
3. **Forgetting costs.** Fast averages trade often. Include realistic spread and commission before judging any system.
4. **Trusting a backtest too much.** If you automate an average-based rule in an Expert Advisor, remember that backtests and demo tests do not guarantee future results. If you trade CFDs, forex or any leveraged product, keep in mind that most retail accounts lose money.

## The bottom line

Moving averages are a lens, not a crystal ball. They turn noisy price into a readable direction, give you an objective trend filter and a consistent exit rule, and they always arrive late. Use them to decide **which side** to trade and **when to step aside**, not to pinpoint entries or forecast the next move. Choose a length that matches your holding period, keep it simple, and judge any rule on its numbers rather than on how good it looks on a chart.

**Before trusting a moving average rule, run its win rate and average win and loss through the [trading expectancy calculator](/en/tools/trading-expectancy-calculator) and see whether the edge survives.**
