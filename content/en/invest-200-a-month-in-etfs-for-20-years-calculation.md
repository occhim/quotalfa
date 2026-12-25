---
id: etf-plan-200-a-month-20-years
order: 41
title: "Investing 200 a Month in ETFs for 20 Years: A Worked Calculation"
description: "What 200 a month in an ETF savings plan could grow to in 20 years: inputs, formulas, results after fees and inflation, and three variants that change the outcome."
date: "2026-12-25"
pillar: fp
coverAlt: "Abstract stacked blocks rising in a gentle curve over a soft gradient, suggesting steady monthly growth"
---

Two hundred a month is a realistic amount for many households: large enough to matter, small enough to keep going through good and bad years. The question most people ask is simple: what could it be worth after 20 years? The honest answer is a range, not a number, because it depends on returns nobody can promise, on fees you can control and on inflation that quietly shrinks the result.

This article solves the case step by step with the [ETF savings plan calculator](/en/tools/etf-savings-plan-calculator), shows the exact formula behind every figure, then changes one input at a time to see what really moves the outcome. If you are new to monthly investing, start with [how an ETF savings plan works](/en/blog/etf-savings-plan-how-it-works).

## The inputs

All returns below are hypothetical assumptions, held constant for the whole period. Real markets never deliver a smooth line.

| Input | Value |
| --- | --- |
| Starting amount | 0 |
| Monthly contribution | 200 |
| Duration | 20 years (240 contributions) |
| Gross annual return (assumed) | 6% |
| ETF TER | 0.20% |
| Annual inflation (assumed) | 2% |

## The formulas

The calculator applies three steps, and you can reproduce each one.

**1. Net annual return = (1 + gross return) × (1 − TER) − 1**

(1.06 × 0.998) − 1 = **5.788%** a year.

**2. Monthly return = (1 + net annual return)^(1/12) − 1**

1.05788^(1/12) − 1 = **0.4700%** a month. Using the twelfth root, rather than dividing by 12, makes twelve monthly steps compound to exactly the annual rate.

**3. Each month: balance = balance × (1 + monthly return) + 200**

Repeat 240 times. Finally, to see what the result buys in today's terms:

**Value in today's money = final value ÷ (1 + inflation)^years**

## The results

| Result | Amount |
| --- | --- |
| Total contributed | 48,000 |
| Final value after the TER | 88,566 |
| Of which growth | 40,566 |
| Cost of the TER over 20 years | 2,122 |
| Value in today's money (2% inflation) | 59,602 |

Three things stand out.

First, growth almost equals what you put in. Of the 88,566, about 46% comes from returns rather than from your own pocket. That is compounding at work, and it is heavily back-loaded: after 10 years the same plan is worth about 32,143, after 15 years about 56,412. Roughly a third of the final value appears in the last five years alone.

Second, a 0.20% TER sounds tiny, yet it costs 2,122 over the period, compared with the same plan at zero cost. The fee is charged every year on the whole balance, including past gains.

Third, inflation matters more than fees here. At 2% a year, 88,566 in 20 years buys roughly what 59,602 buys today. Still well above the 48,000 contributed, but a very different picture from the headline number. You can test other inflation rates with the [inflation calculator](/en/tools/inflation-calculator).

## Three variants and what they teach

Each variant changes one input and keeps everything else as in the base case.

| Scenario | Final value | Growth | TER cost | Today's money |
| --- | --- | --- | --- | --- |
| Base case (6%, TER 0.20%, 20 years) | 88,566 | 40,566 | 2,122 | 59,602 |
| Lower return: 4% gross | 71,152 | 23,152 | 1,616 | 47,883 |
| Higher fees: TER 1.00% | 80,627 | 32,627 | 10,061 | 54,260 |
| Longer horizon: 30 years | 187,607 | 115,607 | 7,295 | 103,572 |

### A lower return: 4% instead of 6%

Two percentage points less return cut the final value by about 17,400 and the growth by over 40%. The lesson is not that 4% is likely or unlikely, but that you should plan with a cautious figure. If your goal only works at an optimistic return, it is not a robust goal. Running the calculator at two or three return levels gives you a range you can actually rely on.

### Higher fees: a 1% TER

Moving from 0.20% to 1.00% raises the fee cost from 2,122 to 10,061, almost five times as much, and the final value drops by about 7,900. Unlike returns, costs are known in advance and fully under your control. That is why comparing ongoing charges is one of the few decisions with a guaranteed payoff. The [ETF fee calculator](/en/tools/etf-fee-calculator) lets you compare two cost levels side by side.

### More time: 30 years instead of 20

Ten more years of the same 200 a month add 24,000 of contributions but more than double the final value, from 88,566 to 187,607. Growth jumps from 40,566 to 115,607. Time is the input with the largest effect, and it is the one you cannot buy back later. Note also that the fee cost grows faster than the horizon: 7,295 over 30 years, because it is charged on an ever larger balance.

## What this calculation leaves out

- **Volatility.** A constant 6% is a simplification. With real returns, the order of good and bad years changes the result, especially near the end when the balance is largest.
- **Taxes.** Tax on gains and dividends depends on your country and on the type of account. Check your local rules before comparing net results.
- **Purchase costs.** Commissions and spreads on each monthly purchase reduce what actually gets invested, and a fixed commission weighs more on a small amount like 200.
- **Currency risk.** An ETF tracking a global index such as the MSCI World holds assets priced in several currencies, so your result in your home currency can differ from the index return.

For a broader view of choosing, holding and costing ETFs, see the [complete guide to ETF investing](/en/blog/etf-investing-complete-guide).

## The bottom line

At an assumed 6% gross return and a 0.20% TER, 200 a month for 20 years turns 48,000 of contributions into about 88,566, or about 59,602 in today's money at 2% inflation. Lower returns and higher fees shave thousands off that figure; ten extra years more than double it. Returns are uncertain, but costs and time are choices you make.

**Run your own numbers with the [ETF savings plan calculator](/en/tools/etf-savings-plan-calculator) and test a cautious, a middle and an optimistic return.**
