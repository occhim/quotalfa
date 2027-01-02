---
id: false-breakouts-filter
order: 23
title: "False Breakouts: How to Filter Fake Breakouts Before They Cost You"
description: "Why most breakouts fail and how to filter them: close confirmation, volatility buffers, retests, volume and context, with the risk maths behind each filter."
date: "2026-12-04"
updated: '2027-01-02'
pillar: trading
coverAlt: "Abstract line pushing through a horizontal band and snapping back below it"
---

A false breakout is a move beyond a clear level that fails to hold and closes back inside the old range. It is the most common way breakout traders lose money, and it cannot be avoided entirely, only filtered and sized.

Breakouts are the most intuitive trade setup there is. Price sits under a level for days, finally pushes through, and everyone who was watching jumps in. The problem is that the same crowd makes the level fragile: stops cluster just beyond it, orders pile up on the break, and once that burst of liquidity is used up, price often falls straight back into the range. The breakout buyers become trapped sellers, and their exits push the move further against them.

You cannot eliminate false breakouts. What you can do is decide in advance which breaks you are willing to trade, and make sure the ones you take have a risk/reward that still works when a good share of them fail. That is what this guide covers.

## What makes a breakout false

A breakout is false when price moves beyond a well-defined level, fails to hold there, and closes back inside the previous range. In practice, most failures share a few traits:

- **The level is obvious.** Round numbers, prior highs and lows, and the edges of a tight range attract stops on both sides. Obvious levels get tested by orders that are designed to fill, not to trend.
- **The break happens on an intrabar spike.** A wick through the level that is gone by the close is a test, not a breakout.
- **There is no follow-through.** A real breakout tends to move away from the level; a false one hovers just beyond it, losing momentum.
- **The context is wrong.** A break against the higher-timeframe trend, or straight into the next major level, has little room to run.

If you need a refresher on how levels are defined in the first place, start with our guide to [support, resistance and market structure](/en/blog/price-action-support-resistance-market-structure).

## Five filters that remove the weakest breaks

Each filter below trades fewer signals for better ones. None of them is free: every filter you add means a later entry, a wider stop or a missed move. The point is to choose consciously.

### 1. Wait for a close beyond the level

The simplest filter is to ignore anything that happens inside the candle and act only on the close of your chosen timeframe. A wick through resistance that closes back below it is not a signal. The cost: your entry is further from the level, so the stop distance grows.

### 2. Add a volatility buffer

A close a few ticks beyond the level is barely different from no break at all. A buffer based on volatility scales with the market. A common approach uses the Average True Range:

**Trigger = Level + (k × ATR)**

With a level at 100.00, an ATR of 0.80 and k = 0.25, the trigger is 100.00 + 0.20 = 100.20. A close below 100.20 does not count. Our article on [ATR-based stops](/en/blog/atr-stop-loss-how-to-use-volatility) explains how to read ATR on different timeframes.

### 3. Trade the retest instead of the break

Many traders skip the initial break entirely and wait for price to come back to the level. If former resistance holds as support and price turns up again, they enter with a stop just below the retest low. This usually gives a tighter stop and a better ratio. The trade-off is clear: strong breakouts often never retest, so you miss some of the best moves.

### 4. Check participation

On markets where volume data is meaningful (centralised exchanges such as equities and futures), a break on volume clearly above the recent average shows real participation. On decentralised markets such as spot forex, tick volume is only a rough proxy, so treat it as secondary evidence at best.

### 5. Read the higher timeframe

A breakout in the direction of the higher-timeframe trend has the wind behind it. A breakout that runs directly into a higher-timeframe level has a ceiling only a short distance away. Before entering, measure the distance to the next significant level: if it is smaller than your stop, the trade does not have room.

## The maths: why filters must improve expectancy, not just win rate

A filter that raises your win rate but shrinks your reward can leave you worse off. Compare the result per trade with the expectancy formula:

**Expectancy (R) = (Win rate × Average win) − (Loss rate × Average loss)**

| Approach | Win rate | Avg win | Avg loss | Expectancy |
|---|---|---|---|---|
| Raw break, tight stop | 35% | 2.0R | 1R | 0.35 × 2 − 0.65 × 1 = **+0.05R** |
| Close + buffer, wider stop | 45% | 1.5R | 1R | 0.45 × 1.5 − 0.55 × 1 = **+0.125R** |
| Retest entry | 40% | 2.5R | 1R | 0.40 × 2.5 − 0.60 × 1 = **+0.40R** |

These figures are illustrative inputs, not measured results: plug in the numbers from your own journal or backtest. The lesson is structural. A filter is only worth keeping if the trades it removes were, on average, worse than the ones it keeps, and only your own data can show that. Remember too that a backtest or demo test does not guarantee future results.

### Worked example: how each filter changes your size

Here is a worked example you can recompute. Account: €10,000. Risk per trade: 1%, so €100. Level at 100.00, ATR 0.80, and the stop in every case just below the range at 99.40.

**Position size = Amount at risk ÷ (Entry − Stop)**

| Entry method | Entry | Stop distance | Units (€100 ÷ distance) |
|---|---|---|---|
| Raw break | 100.05 | 0.65 | 153 |
| Close + 0.25 ATR buffer | 100.20 | 0.80 | 125 |
| Retest, stop under retest low at 99.70 | 100.10 | 0.40 | 250 |

The buffer entry costs you 28 units for the same euro risk; the retest entry doubles the size because the stop is tighter. Sizes are rounded down, so the real risk is slightly under €100. This is why the filter and the size must be decided together.

Because filters change your stop distance, recalculate position size every time. With a fixed percentage risk, a wider stop must mean a smaller position, otherwise the filter quietly increases your risk per trade. If you trade CFDs, forex or any leveraged product, keep in mind that most retail accounts lose money.

## Frequently asked questions

**Is a retest entry always better than buying the break?** No. It gives a tighter stop, but strong breakouts often never come back, so you trade fewer of the best moves. Only your own records can show which approach has the higher expectancy for your market.

**What ATR multiple should I use for the buffer?** There is no standard value. Small fractions such as 0.1 to 0.5 ATR are common starting points; test the value on historical data and keep it fixed once chosen.

**Do false breakouts happen more on lower timeframes?** Shorter timeframes carry more noise relative to the move, and costs weigh more on small stops, so filters matter more there. The same logic applies on every timeframe.

## The bottom line

False breakouts are part of the cost of trading breakouts, not a sign that the method is broken. Write down which filters you use, apply them every time, size each trade from the actual stop distance, and judge the result by expectancy over a large sample rather than by the last few trades.

For the full framework behind stops, sizing and expectancy, see the [trading risk management guide](/en/blog/trading-risk-management-complete-guide).

**Test your own breakout numbers with the [trading expectancy calculator](/en/tools/trading-expectancy-calculator), then size the trade with the [position size calculator](/en/tools/position-size-calculator) before you risk real money.**
