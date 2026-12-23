---
id: savings-rate-gross-net-effective
order: 40
title: "Savings Account Interest: Gross, Net and Effective Rate Explained"
description: "Gross rate, net rate, AER or APY: what each savings rate means, how to convert between them and how to compare offers fairly, with worked formulas."
date: "2026-12-23"
pillar: fp
coverAlt: "Abstract layered bars of different heights over a soft gradient, suggesting rates being peeled back"
---

Every savings offer leads with a percentage, but that number can mean three different things. The **gross rate** is what the bank pays before tax. The **net rate** is what you keep after tax. The **effective rate**, sold as AER in the UK, APY in the US or TAE in much of continental Europe, is what the account actually yields over a year once interest earns interest. Two accounts with the same headline rate can pay different amounts, and an account with a lower headline rate can pay more. Knowing how the three relate is the only way to compare offers on equal terms.

You can check every figure in this guide with the [savings interest calculator](/en/tools/savings-interest-calculator).

## The three rates, defined

### Gross (nominal) rate

The annual rate the bank applies before any tax or fee. It says nothing about how often interest is credited, so on its own it is not enough to compare accounts.

### Effective annual rate

The yield over one year including compounding. If interest is credited **k** times a year at a nominal rate **r**:

**Effective rate = (1 + r ÷ k)^k − 1**

The more often interest is credited, the higher the effective rate, because each credit starts earning interest straight away.

### Net rate

The yield after tax on interest. With a tax rate **T** applied to the interest:

**Net yield = Effective rate × (1 − T)**

Whether interest is taxed, at what rate, whether tax is withheld at source and whether tax-free allowances or sheltered accounts exist all depend on the country you live in. The examples below use a hypothetical rate; use the one that applies to you.

## How compounding frequency changes the yield

Take 10,000 at a nominal 3.00% for one year:

| Interest credited | Formula | Balance after 1 year | Effective rate |
|---|---|---|---|
| Annually | 10,000 × (1 + 0.03) | 10,300.00 | 3.000% |
| Quarterly | 10,000 × (1 + 0.03 ÷ 4)^4 | 10,303.39 | 3.034% |
| Monthly | 10,000 × (1 + 0.03 ÷ 12)^12 | 10,304.16 | 3.042% |
| Daily | 10,000 × (1 + 0.03 ÷ 365)^365 | 10,304.53 | 3.045% |

The difference is small at these rates, a few euros on 10,000, but it is the reason a regulated effective rate exists: it puts monthly-paying and annually-paying accounts on the same scale.

### When a lower headline rate wins

Compare two hypothetical offers on 10,000 for a year:

- **Account A**: 3.10% nominal, credited annually → effective 3.100%, interest 310.00
- **Account B**: 3.00% nominal, credited monthly → effective 3.042%, interest 304.16

Here A still wins, because a 0.10 point gap in nominal rate is larger than what monthly compounding adds. Compounding frequency matters only when headline rates are close. Always compare effective rates, never headline against headline.

## From gross to net: a full example

Account B again, with a hypothetical 25% tax on interest, a 2% inflation rate and the tax applied to the year's interest:

| Step | Calculation | Result |
|---|---|---|
| Gross interest | 10,000 × ((1 + 0.03 ÷ 12)^12 − 1) | 304.16 |
| Tax on interest | 304.16 × 25% | 76.04 |
| Net interest | 304.16 − 76.04 | 228.12 |
| Net yield | 228.12 ÷ 10,000 | 2.281% |
| Real net yield | 1.02281 ÷ 1.02 − 1 | 0.276% |

A 3% headline rate turns into a little over a quarter of a point of real purchasing-power growth. That is not a failure of the account; it is what cash earns once tax and inflation are counted. For the inflation side, the [inflation calculator](/en/tools/inflation-calculator) shows what a balance is worth in today's money.

### Withholding during the year

Some countries withhold tax every time interest is credited. Then each monthly credit compounds on a net amount, and the year's net interest falls slightly: in the example above it would be about 227.33 instead of 228.12. The gap is tiny, but it explains why your statement may not match a calculator to the cent.

### Fees count as negative interest

A fixed account fee of 20 a year takes net interest from 228.12 to 208.12, a net yield of 2.08%, and the real yield drops to about 0.08%. On small balances a flat fee can wipe out the interest entirely. Some countries also levy stamp duties or wealth taxes on balances; treat them the same way.

## Traps that distort the headline rate

### Introductory rates

A rate of 4% for the first three months, then 2%, is not a 4% account. On 10,000 credited monthly:

**10,000 × (1 + 0.04 ÷ 12)^3 × (1 + 0.02 ÷ 12)^9 = 10,252.85**

That is an effective 2.53% for the year, below the plain 3% account in the table above.

### Caps and tiers

Rates that apply only up to a balance limit, or only on new money, lower the effective rate on everything above the cap. Work out the blended figure: interest on each tier, summed, divided by the total balance.

### Day-count conventions

Some banks compute interest on a 360-day year, others on 365. On the same nominal rate, a 360-day basis pays slightly more for the same calendar period. Check the terms.

## A checklist for comparing offers

1. Convert every offer to its **effective annual rate**.
2. Adjust for **promotional periods, caps and tiers** over the time you will actually hold the money.
3. Subtract **fees and balance taxes**.
4. Apply **your own tax rate** to get the net yield.
5. Compare the net yield with **inflation** to see the real result.
6. Check **access rules and deposit protection** in your country before chasing a few basis points. Our guide on [fixed-term deposits vs easy-access savings](/en/blog/fixed-term-deposit-vs-easy-access-savings) covers the trade-off.

Where the account sits in your wider plan matters as much as its rate: see [how to save money with a complete system](/en/blog/how-to-save-money-complete-system).

## The bottom line

The headline rate is a starting point. The effective rate tells you what the account pays, the net rate tells you what you keep, and the real rate tells you whether your money is growing at all. Compare offers only on effective and net figures, count fees and promotional periods, and check local tax rules. **Run your own numbers in the [savings interest calculator](/en/tools/savings-interest-calculator) and see gross, net, effective and real yield side by side.**
