---
id: expectancy
order: 7
title: "Expectancy: Why a 70% Win Rate Can Still Lose You Money"
description: "The formula that tells you whether a trading system has an edge: how to combine win rate and risk/reward, with examples and a breakeven table."
date: "2026-11-12"
updated: '2027-01-02'
pillar: trading
cover: /images/cover-expectancy.svg
coverAlt: "Histogram of a system’s results: many small losses and fewer, larger wins"
---

Expectancy is the average profit or loss per trade, measured in units of risk (R). It combines win rate and risk/reward into one number that tells you whether a trading system has an edge before costs and after them.

Seven winning trades out of ten and the account still shrinks. It happens more often than people think, and those it happens to usually go looking for a better entry when the problem lies elsewhere. Until you know one number about your system, you cannot tell whether you are working or gambling. That number is expectancy, and it takes two minutes to calculate.

## What expectancy is

It is the average result you can expect from each trade over a large number of trades. It is expressed in R, multiples of the risk taken: if you risk €100 per trade, 1R is €100.

### The formula

**Expectancy = (Win rate × Average win) − (Loss rate × Average loss)**

A positive value indicates a statistical edge. A negative one means that if you carry on, you will lose: it is not a matter of luck but of time.

## Two systems compared

### System A: wins rarely, makes money

- Win rate 40%, average win 2R, average loss 1R
- Expectancy = (0.40 × 2) − (0.60 × 1) = **+0.20R per trade**

Over 100 trades risking €100 each: about +€2,000, before costs.

### System B: wins often, loses money

- Win rate 70%, average win 0.3R, average loss 1R
- Expectancy = (0.70 × 0.3) − (0.30 × 1) = **−0.09R per trade**

Over 100 trades: about −€900. Seven trades in ten are winners and the system destroys capital. It is the typical profile of someone who banks gains quickly and lets losses run.

## The breakeven win rate

Every ratio of average win to average loss has a minimum share of winners below which you lose.

![Minimum win rate to break even by reward/risk ratio](/images/fig-expectancy-en.svg)

| Average win : average loss | Breakeven win rate |
|---|---|
| 0.5 : 1 | 66.7% |
| 1 : 1 | 50.0% |
| 2 : 1 | 33.3% |
| 3 : 1 | 25.0% |

The formula is: average loss ÷ (average win + average loss). At 2:1 you can be wrong on two trades out of three and still break even.

## Three things the formula leaves out

### Costs

Commissions, spread and slippage come off every trade. A system grossing +0.10R with costs of 0.12R per trade is a losing system. Always compute expectancy net.

For example, take System A above at +0.20R gross. If spread, commission and slippage average €8 per trade on a €100 risk, costs are 0.08R, so net expectancy falls to **+0.12R**. Over 100 trades at €100 risk that is about €1,200 instead of €2,000 on paper. These are illustrative inputs; measure your own costs from your statements.

### Sample size

Ten trades prove nothing. You need at least a hundred, executed under the same rules, for the number to mean anything. Before that you are measuring chance.

### Sequence

Positive expectancy does not rule out long losing runs. With a 40% win rate, ten straight losses are far more common than intuition suggests: in a simple simulation of 20,000 random sequences of 300 independent trades, about half contained a run of ten or more losses. That is why expectancy must always be paired with small risk per trade.

## How to calculate yours

1. Log every trade in a journal: initial risk and result in R.
2. After a hundred trades, compute win rate, average win and average loss.
3. Apply the formula, subtracting average costs.
4. Repeat per setup: often a single one generates the whole edge.

## Frequently asked questions

**What counts as a good expectancy?** Any value that stays positive after costs and over a large sample. A small positive number with controlled risk is more useful than a large one based on twenty trades.

**Should I measure expectancy in R or in money?** In R. It removes the effect of changing position size and lets you compare setups and periods fairly.

**Can a backtest prove expectancy?** It can estimate it. Backtests and demo trading do not guarantee future results, and the estimate is only as good as the costs and rules you put in.

## The bottom line

Win rate tells you how often you are right; expectancy tells you whether being right pays. Judge a system by the second number, never the first.

For how expectancy fits with sizing, drawdown and risk of ruin, read the [trading risk management guide](/en/blog/trading-risk-management-complete-guide). If you trade CFDs, forex or other leveraged products, remember that most retail accounts lose money.

**Calculate yours now:** enter your figures in the [trading expectancy calculator](/en/tools/trading-expectancy-calculator). If you do not have them yet, the journal template is in the [Pre-Trade Checklist](/en/checklist).
