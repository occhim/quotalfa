---
id: trading-journal-respect-stop-loss
order: 25
title: "Trading Journal: How to Stick to Your Stop Loss (Practical Techniques)"
description: "Why traders move or remove their stop loss, what it really costs in R, and practical techniques to make respecting the stop automatic."
date: "2026-12-06"
pillar: trading
coverAlt: "Abstract horizontal line holding firm against a wave of soft gradient shapes"
---

Most traders know where their stop loss should go. The hard part is leaving it there. A stop that gets widened "just this once", cancelled because "it will come back", or hit and then immediately re-entered is no longer risk management. It is a suggestion.

This matters because every other number in your plan depends on the stop. Your [position size](/en/tools#position-size), your risk per trade and your expectancy are all calculated from the distance between entry and stop. Move the stop and you silently change all of them at once. This Sunday's journal session focuses on one behaviour: **keeping the stop where the plan put it.**

## What a moved stop really costs

The cleanest way to see the damage is to measure it in R, where 1R is the amount you planned to risk on the trade.

Take a simple example. Your plan risks 1R per trade. On ten trades you respect the stop nine times. On the tenth, you widen it twice and finally close at -3R.

- Planned loss on that trade: -1R
- Actual loss: -3R
- Extra cost: 2R

If your average winner is +2R, that one decision erased a full winning trade. Repeat it once a month and it can turn a positive expectancy negative. The formula is simple:

**Cost of stop violations = sum of (actual loss − planned loss) across all violated trades**

Your journal already contains this number. You just have to extract it.

## Step 1: Tag every stop violation

Add a column or tag to your journal called "Stop respected?" with three possible values:

| Tag | Meaning |
|---|---|
| Yes | Stop placed before entry and left untouched |
| Moved | Stop widened or cancelled after entry |
| Re-entry | Stopped out, then re-entered outside the plan |

Tightening a stop to lock in profit according to your rules is not a violation. Moving it away from price is.

Review the last 20 to 50 trades. Count each tag and calculate the extra cost in R using the formula above. Seeing "Moved: 4 trades, extra cost 5.5R" is far more persuasive than any general advice.

## Step 2: Find the trigger

Stop violations rarely happen at random. In the [recurring mistake method](/en/blog/trading-journal-recurring-mistake-how-to-find-it) we looked for patterns; apply the same idea here. For each violated trade, note:

- **Context**: time of day, session, instrument, whether news was due
- **State**: tired, after a loss, after a big win, trading larger than usual
- **Thought**: the exact sentence in your head, such as "it is just a wick" or "I can't take another loss today"

Usually one or two triggers explain most violations. That tells you where to put the fix.

## Step 3: Practical techniques that remove the decision

Willpower is unreliable under pressure. The goal is to design your process so that respecting the stop requires no decision at all.

### Place the stop before or with the entry

Use an order type that attaches the stop at the moment of entry. If the stop does not exist yet, you are still deciding, and decisions made while a position moves against you are rarely good ones. Remember that a stop order caps a loss only in normal conditions: gaps and fast markets can cause slippage beyond the stop level.

### Size from the stop, never the other way round

Decide the stop location from the chart first, then calculate the position size so that hitting it costs exactly your planned risk. If the correct stop makes the size too small to be worth it, skip the trade. Shrinking the stop to fit a bigger size is how stops end up in places the market easily reaches. For choosing the level itself, see [where to put your stop loss](/en/blog/stop-loss-placement-where-to-put-it).

**Position size = (account × risk %) ÷ (stop distance × value per point)**

### Write the invalidation, not just the price

Before entering, write one sentence: "This idea is wrong if price closes below the prior swing low." When price gets there, the sentence makes clear the trade has failed, not that you have.

### Add friction to changes

Create a personal rule: any change to the stop that increases risk must be written in the journal with a reason *before* you make it. Often the act of writing exposes the reasoning as hope.

### Step away after placing the order

If watching every tick pushes you to intervene, set alerts and close the chart. You cannot drag a stop you are not looking at.

### Use a cooling-off rule after a stop-out

To prevent impulsive re-entries, require a fixed pause, such as one full candle on your trading timeframe or 30 minutes, before any new trade on the same instrument.

## Step 4: Track the streak

Add a simple counter to your weekly review: consecutive trades with the stop respected. Process metrics like this are within your control in a way that profit is not, and they reinforce the behaviour you want. If the streak breaks, log the trigger and restart. No punishment, just data.

## The bottom line

A stop loss only protects you if it stays where the plan put it. Measure the extra cost of your violations in R, identify the trigger behind them, and use techniques that remove the decision in the moment: stop attached at entry, size calculated from the stop, written invalidation and friction before any change.

**Before your next trade, use the [position size calculator](/en/tools#position-size) to size from your stop, so the loss you planned is the loss you take.**
