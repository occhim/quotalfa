---
id: pillar-risk-management
order: 40
title: 'Risk Management in Trading: The Complete Guide'
description: 'How to manage risk in trading step by step: position sizing, stop loss placement, ATR stops, expectancy, drawdown, risk of ruin and leverage, with free calculators.'
date: '2026-12-18'
pillar: trading
coverAlt: 'A price line held between a ceiling and a floor of protective levels'
---

Most traders spend their time looking for better entries. The traders who last spend it on risk. An average entry with disciplined risk can survive for years; a brilliant entry with no limit on losses ends the account at the first bad streak. This guide collects every piece of risk management in the order you apply them, each with a deeper article and a calculator to check your own numbers.

## 1. Start from the loss you accept

Every trade begins with one decision: how much of the account you are willing to lose if you are wrong. A common range is 0.5% to 2% per trade. The point is not the exact number but that it is fixed before entry and does not change because you feel confident.

Read why a small fixed risk is the foundation: [position sizing and the 1% rule](/en/blog/position-sizing-one-percent-rule).

## 2. Put the stop where the idea is wrong

The stop loss is not a number of points you can afford: it is the price at which the reason for the trade no longer holds. Under the structure that justified a long, above the one that justified a short, with a margin for normal noise.

- Where to put it and where not to: [stop loss placement](/en/blog/stop-loss-placement-where-to-put-it)
- How to scale the stop to the market’s current volatility: [ATR stop loss](/en/blog/atr-stop-loss-how-to-use-volatility)
- How to read the structure in the first place: [price action, support and resistance](/en/blog/price-action-support-resistance-market-structure)

## 3. Let the size follow from risk and stop

Once risk and stop are fixed, the position size is not a choice but a calculation:

**Units = (Account × Risk %) ÷ |Entry − Stop|**

A wider stop means a smaller position, a tighter stop a larger one, and the money at risk stays the same. The [position size calculator](/en/tools/position-size-calculator) does the arithmetic for any market.

## 4. Check what leverage really does

With CFDs, futures and margin accounts, leverage decides how much margin is locked, not how much you lose at the stop. The danger is indirect: a small margin makes it easy to open positions far larger than the account can bear. After sizing from the stop, check the margin, the effective leverage on the whole account and the overnight financing with the [CFD margin calculator](/en/tools/cfd-margin-calculator).

## 5. Know whether the system makes money at all

Risk control cannot rescue a strategy that loses on average. Expectancy combines win rate and the size of wins and losses:

**Expectancy = Win rate × Average win − Loss rate × Average loss**

A 40% win rate is profitable if wins are twice the size of losses; a 70% win rate loses if losses are three times the wins. See [expectancy, risk/reward and win rate](/en/blog/expectancy-risk-reward-win-rate) and run your statistics in the [trading expectancy calculator](/en/tools/trading-expectancy-calculator).

## 6. Understand drawdowns before they happen

Losses are not symmetrical with the gains needed to recover them:

**Gain needed = Drawdown ÷ (1 − Drawdown)**

A 20% drawdown needs a 25% gain to get back to even; a 50% drawdown needs 100%. Use the [drawdown recovery calculator](/en/tools/drawdown-recovery-calculator) to see how long recovery takes at a realistic return.

## 7. Measure the risk of ruin

Even a strategy with positive expectancy can hit a drawdown you cannot accept, if the risk per trade is too high or the edge is thin. The [risk of ruin calculator](/en/tools/risk-of-ruin-calculator) simulates 2,000 sequences of trades with your statistics and shows how often they cross your limit. Try the same strategy at 1%, 2% and 5% risk: the probability of a deep drawdown rises much faster than the risk itself.

## 8. Add rules for the bad days

Risk is also behavioural. Most account-ending losses come from breaking rules, not from a single unlucky trade.

- A daily loss limit: stop trading after two or three losing trades or a set percentage.
- A weekly review to spot the error that repeats: [the 20-minute weekly review](/en/blog/trading-journal-weekly-review-20-minutes) and [how to find your recurring mistake](/en/blog/trading-journal-recurring-mistake-how-to-find-it)
- Techniques to stop moving the stop: [how to stick to your stop loss](/en/blog/trading-journal-how-to-stick-to-your-stop-loss)
- Days not to trade at all: [when not to trade](/en/blog/trading-journal-when-not-to-trade), including high-impact releases on the [macro calendar](/en/blog/macro-calendar-data-that-moves-markets)

## 9. Apply the same tests to automated systems

An Expert Advisor is a strategy written in code, and the same numbers decide whether it is viable: expectancy, maximum drawdown, risk per trade and the number of trades behind the statistics. Read [what an Expert Advisor can and cannot do](/en/blog/expert-advisor-what-it-is-what-it-can-and-cannot-do) before trusting any backtest.

## The checklist before every trade

1. Risk per trade fixed in advance.
2. Stop at the level that invalidates the idea.
3. Size calculated from risk and stop.
4. Margin and effective leverage checked.
5. No high-impact data release in the next hour, unless that is your strategy.
6. Daily loss limit not reached.
7. Trade recorded in the journal.

## Frequently asked questions

**Is 1% risk per trade always right?** It is a sensible starting point. Lower is better while you are learning or when statistics are based on few trades.

**Should I move the stop to break-even quickly?** Moving it too early turns many trades that would have worked into small losses. Move it according to a rule decided in advance, not to relieve anxiety.

**How many trades do I need before I trust my statistics?** At least 100 is a common minimum; fewer can make the win rate look much better or worse than it is.

CFDs and leveraged products are complex and most retail accounts lose money with them. This guide is for information and education only and is not financial advice. Past results, including backtests, do not guarantee future results.
