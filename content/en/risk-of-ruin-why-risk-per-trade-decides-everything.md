---
id: risk-of-ruin
order: 45
title: "Risk of Ruin: Why Risk per Trade Decides Everything"
description: "What risk of ruin is, how to estimate it with a Monte Carlo simulation and why doubling risk per trade can multiply the odds of a deep drawdown."
date: "2027-01-01"
pillar: trading
coverAlt: "A fan of diverging equity lines, some rising and a few crossing a red horizontal threshold"
---

Most traders spend their time on entries: which setup, which indicator, which timeframe. Yet two traders with the same strategy, the same win rate and the same reward/risk can end a year in completely different places. One is still trading; the other has stopped after a drawdown he could not stand. The difference is a single number chosen before every order: **the percentage of the account at risk on each trade**. Risk of ruin is the concept that makes this visible, and you can test it yourself with the [risk of ruin calculator](/en/tools/risk-of-ruin-calculator).

## What risk of ruin means

Risk of ruin is the probability that an account falls by a given amount before the edge of the strategy has time to show up. In the textbook version “ruin” means zero. In practice, ruin arrives much earlier: it is the drawdown at which you stop following your rules, change strategy in panic or close the account. For many people that is somewhere between 20% and 50%.

So the useful question is not “can I lose everything?” but **“how often will a strategy like mine hit the drawdown I cannot accept?”**

### Edge and sizing are two separate problems

The edge is measured by expectancy, in units of risk (R):

**Expectancy = Win rate × Reward/risk − (1 − Win rate)**

With a 45% win rate and a reward/risk of 1.5, expectancy is 0.45 × 1.5 − 0.55 = **+0.125 R** per trade. The strategy earns on average. Sizing decides whether you survive the path to that average. We cover expectancy in detail in [expectancy, risk/reward and win rate](/en/blog/expectancy-risk-reward-win-rate).

## Why losing streaks hurt more than you think

When you risk a fixed percentage of current equity, a streak of losses shrinks the account geometrically:

**Drawdown after n losses = 1 − (1 − risk)^n**

And every drawdown needs a larger gain to be recovered:

**Gain needed to recover = Drawdown ÷ (1 − Drawdown)**

| Risk per trade | Drawdown after 10 straight losses | Gain needed to recover |
|---|---|---|
| 1% | 9.6% | 10.6% |
| 2% | 18.3% | 22.4% |
| 5% | 40.1% | 67.0% |

Ten losses in a row are not rare for a strategy that wins 45% of the time and trades hundreds of times. At 1% they are an annoyance; at 5% they are a crisis.

## Estimating risk of ruin with a simulation

Classic formulas assume fixed stakes and ruin at zero. A Monte Carlo simulation is more realistic: it replays thousands of random sequences of trades with your statistics and counts how many cross your limit. The calculator on Quotalfa runs **2,000 sequences**, each trade risking a percentage of **current** equity, and records the deepest drawdown from a previous peak.

### The base case

| Input | Value |
|---|---|
| Win rate | 45% |
| Reward/risk | 1.5 |
| Unacceptable drawdown | 30% |
| Number of trades | 200 |

We ran the same simulation in Python, with the same method and seed as the calculator, changing only the risk per trade:

| Risk per trade | Sequences hitting −30% | Max drawdown, worst 5% | Median final equity (start 100) |
|---|---|---|---|
| 0.5% | 0.0% | 11.0% | 112.9 |
| 1% | 0.2% | 21.2% | 126.4 |
| 2% | 20.1% | 38.5% | 155.0 |
| 3% | 58.4% | 52.6% | 184.2 |
| 5% | 96.9% | 73.2% | 237.9 |

Going from 1% to 2% doubles the risk but raises the share of sequences that hit −30% from 0.2% to about one in five. At 5% almost every sequence crosses the line. The median final equity keeps rising with risk, and that is the trap: the “typical” result looks better precisely while the chance of living through an unbearable drawdown explodes. Few traders actually reach the end of a sequence that passed through −50% along the way.

## Variants: what changes the picture

### A smaller edge

Same reward/risk, win rate down to 40%: expectancy becomes exactly 0 R. At 1% risk, 6.8% of sequences hit −30%; at 2%, 58.6%; and the median final equity falls below 100 in every case (98.5 at 1%, 94.2 at 2%). **Sizing cannot create an edge**: with zero or negative expectancy, lower risk only slows the decline.

### A different profile, similar edge

Win rate 55% with reward/risk 1.0 gives +0.10 R, close to the base case. At 2% risk, 8.1% of sequences hit −30%, against 20.1% in the base case. A higher win rate produces shorter losing streaks, so the same edge can support slightly more risk. It still does not make 5% safe: 88.0% of sequences cross the limit.

### What these variants teach

- Risk of ruin grows much faster than risk per trade: it is not linear.
- The thinner the edge, the lower the risk you can afford.
- Statistics measured on few trades are uncertain: if your real win rate is 40% instead of 45%, the table above changes completely.

## Limits of the model

The simulation assumes independent trades and constant statistics. Real markets are different: losses tend to cluster in difficult phases, win rate and reward/risk drift over time, and gaps or slippage can make a loss larger than 1 R. Treat the output as a **comparison between risk levels**, not as a forecast. Backtests and demo results do not guarantee future results. If you trade CFDs, forex or any leveraged product, remember that most retail accounts lose money, and leverage makes the sizing mistakes above faster.

## A practical routine

1. Measure win rate and reward/risk on at least 100 trades, real or properly tested.
2. Decide the drawdown you would not accept, before it happens.
3. Test 0.5%, 1% and 2% in the simulator and pick the level where the probability of hitting your limit is low.
4. Turn that percentage into units on every order with the [position size calculator](/en/tools/position-size-calculator).

For the full framework, from stops to exposure limits, see the [trading risk management complete guide](/en/blog/trading-risk-management-complete-guide).

## The bottom line

Your entry decides whether a trade makes money; your risk per trade decides whether you are still trading next year. Doubling risk does not double danger: it can multiply it many times over. **[Run your own statistics through the risk of ruin calculator](/en/tools/risk-of-ruin-calculator) and choose your risk per trade before the market chooses it for you.**
