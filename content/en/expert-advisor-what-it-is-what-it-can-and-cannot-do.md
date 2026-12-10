---
id: expert-advisor-what-it-is
order: 29
title: "What Is an Expert Advisor? What Trading Robots Can and Cannot Do"
description: "What an Expert Advisor is, how it executes a strategy in MetaTrader, what automation genuinely improves and the limits no trading robot can remove."
date: "2026-12-10"
pillar: trading
coverAlt: "Abstract grid of connected nodes and thin circuit-like lines over a softly graded background"
---

An Expert Advisor (EA) is a program that runs inside the MetaTrader platform and trades according to rules written in code. It reads prices, applies its conditions, and opens, manages and closes positions without a human pressing the buttons. Despite the name, an EA is neither an expert nor an advisor: it is a set of instructions executed consistently.

The topic matters now because automated strategies are easier to obtain than ever. Marketplaces, forums and AI coding tools make it possible to download or generate an EA in minutes. What has not become easier is judging whether the logic inside has any edge. Understanding what an EA is, and what it is not, is the first filter.

## How an Expert Advisor works

An EA is usually written in MQL4 (for MetaTrader 4) or MQL5 (for MetaTrader 5). Its code reacts to events, most often the arrival of a new price tick or the close of a bar. On each event it runs the same cycle:

1. **Read data**: current prices, indicator values, open positions, account balance.
2. **Check conditions**: for example, "the fast moving average crossed above the slow one and no position is open".
3. **Act**: send an order, move a stop, close a trade or do nothing.

Everything the EA does must be expressed as an explicit rule. If a trader's method depends on "it looks like a strong level", that judgement has to be translated into something measurable, such as a price within a set distance of a prior swing high, before a program can use it.

### Typical components

| Component | What it decides |
| --- | --- |
| Entry logic | When a signal is valid |
| Exit logic | Stop loss, take profit, trailing or time-based exit |
| Position sizing | Lot size per trade, fixed or based on risk |
| Filters | Sessions, spread limits, news windows, trend conditions |
| Safety rules | Maximum open trades, daily loss limit, behaviour after disconnection |

## What an EA can genuinely do

**Apply rules without hesitation.** An EA does not skip a valid signal after three losses, and it does not move a stop because it hopes the market will turn. For many traders, the gap between the plan and what they actually did is the largest source of poor results, and automation closes that gap.

**Make testing possible.** Because the rules are explicit, the strategy can be run on historical data in the Strategy Tester. That produces metrics such as number of trades, win rate, profit factor and maximum drawdown that a discretionary method rarely gets.

**Size positions precisely.** The standard risk formula is easy to code:

> lot size = (balance × risk %) ÷ (stop distance in points × value per point per lot)

With a €10,000 balance, 1% risk, a 200-point stop and €1 per point per lot, the result is €100 ÷ €200 = 0.5 lots. Our guide to [position sizing and the 1% rule](/en/blog/position-sizing-one-percent-rule) explains why this matters more than the entry signal.

## What an EA cannot do

**Create an edge that the rules do not have.** Automation executes a strategy; it does not improve it. If the expectancy of the rules is negative, the EA will lose money more efficiently. Expectancy per trade is:

> E = (win rate × average win) − (loss rate × average loss)

A system that wins 70% of the time with an average win of €40 and an average loss of €120 has E = (0.70 × 40) − (0.30 × 120) = 28 − 36 = −€8 per trade. A high win rate alone says little, as our article on [expectancy and win rate](/en/blog/expectancy-risk-reward-win-rate) shows.

**Guarantee that the past repeats.** A backtest describes how the rules would have behaved on one data set. Markets change volatility, spreads and behaviour. Backtests and demo tests do not guarantee future results, and a strategy tuned closely to history (overfitting) often fails first on new data.

**Remove execution costs and risks.** Spreads, commissions, swaps, slippage and requotes all hit live results. An EA can also fail for technical reasons: a disconnected terminal, a restarted server or a broker changing contract specifications.

**Replace supervision.** A robot running unattended can keep trading through conditions its rules were never designed for. Someone has to check logs, compare live behaviour to the test and decide when to switch it off.

## Warning signs when evaluating an EA

- A very smooth equity curve with almost no losing periods, often a sign of martingale or grid logic that hides tail risk.
- Results shown without trade count, test period, costs or maximum drawdown.
- Promised monthly returns or a "never loses" claim.
- Only a backtest, with no forward test on a demo or small live account.

If an EA trades CFDs or forex with leverage, keep in mind that most retail accounts lose money on these products. Leverage magnifies both the strategy's flaws and the cost of a technical failure.

## The bottom line

An Expert Advisor is a tool for executing rules with discipline and for measuring them through testing. It cannot supply an edge, it cannot make the past repeat and it still needs supervision. Judge any EA by its logic, its expectancy, its drawdown and its behaviour on data it was not built on. **Before running any automated strategy, check its numbers with the [expectancy calculator](/en/tools#expectancy), then read how we document EAs on the [Expert Advisor page](/en/ea).**
