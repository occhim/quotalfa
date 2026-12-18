// Titoli e descrizioni per Google (title e meta description), separati dal titolo H1 della pagina.
// Chiave: lingua/slug. Usati da app/[lang]/blog/[slug]/page.jsx e app/[lang]/tools/[slug]/page.jsx.

export const seoOverrides = {
  'en/pullback-trading-how-to-enter-a-trend': {
    title: 'Pullback Trading Strategy: How to Enter a Trend (With Rules)',
    description: 'Step-by-step pullback trading rules: confirm the trend, spot a healthy retracement, time the entry and set a stop that keeps risk/reward positive.',
  },
  'en/false-breakouts-how-to-filter-fake-breakouts': {
    title: 'False Breakouts: 5 Filters to Avoid Fake Breakouts',
    description: 'Why most breakouts fail and five filters to avoid them: close confirmation, volatility buffer, retest, volume and context, with the risk maths behind each.',
  },
  'it/pac-etf-come-funziona-piano-di-accumulo': {
    title: 'PAC in ETF: come funziona e quanto rende in 20 anni',
    description: 'Come funziona il piano di accumulo in ETF, quanto costa e quanto può valere in 20 anni. Con simulatore gratuito: versamento mensile, TER e inflazione.',
  },
  'en/emergency-fund-how-much-where-to-keep-it': {
    title: 'Emergency Fund: How Much You Need and Where to Keep It',
    description: 'How many months of expenses to keep in an emergency fund, how to work out your own number and where to keep the cash safe and easy to reach.',
  },
  'en/etf-costs-ter-spread-fees-true-cost': {
    title: 'ETF Fees Explained: TER, Spreads and Trading Costs',
    description: 'The TER is only part of what an ETF costs. See how ongoing charges, spreads and commissions add up, and compare two funds with a free fee calculator.',
  },
  'en/accumulating-vs-distributing-etfs-which-is-better': {
    title: 'Accumulating vs Distributing ETFs: Which Is Better?',
    description: 'Accumulating or distributing ETF? How each handles dividends, what tax drag costs over the years and how to choose for your goals and local rules.',
  },
  'en/macro-calendar-data-that-moves-markets': {
    title: 'Economic Calendar: 5 Data Releases That Move Markets',
    description: 'Inflation, jobs, central bank decisions, PMIs and GDP: what each release measures, when it comes out and how it changes market risk that week.',
  },
  'it/conto-deposito-vincolato-o-svincolabile': {
    title: 'Conto deposito vincolato o svincolabile: quale scegliere',
    description: 'Vincolato o svincolabile? Tassi, penali, rischio tasso e garanzia dei depositi a confronto, con un calcolatore gratuito del rendimento netto e reale.',
  },
  'en/asset-allocation-by-age-stocks-bonds-split': {
    title: 'Asset Allocation by Age: How to Split Stocks and Bonds',
    description: 'Age-based rules for splitting stocks and bonds, where they fall short, and a simple drawdown test to size your equity share for your own risk.',
  },
  'it/costi-etf-ter-spread-commissioni': {
    title: 'Costi degli ETF: TER, spread e commissioni spiegati',
    description: 'Il TER è solo una parte del costo di un ETF. Come si sommano spese correnti, spread e commissioni, e un calcolatore gratuito per confrontare due fondi.',
  },
  'it/etf-accumulazione-o-distribuzione-quale-conviene': {
    title: 'ETF ad accumulazione o distribuzione: quale conviene?',
    description: 'Accumulazione o distribuzione? Come gli ETF gestiscono i dividendi, quanto pesa il carico fiscale negli anni e come scegliere in base ai tuoi obiettivi.',
  },
  'en/expert-advisor-what-it-is-what-it-can-and-cannot-do': {
    title: 'What Is an Expert Advisor (EA)? What Trading Robots Can Do',
    description: 'What an Expert Advisor is, how it runs a strategy in MetaTrader, what automation really improves and the limits no trading robot can remove.',
  },
  'en/atr-stop-loss-how-to-use-volatility': {
    title: 'ATR Stop Loss: How to Set Stops With Volatility',
    description: 'How the Average True Range works, how to set an ATR stop with a multiplier and how to turn that stop into a position size with fixed risk.',
  },
  'en/trend-following-basic-rules': {
    title: 'Trend Following Strategy: The Basic Rules Explained',
    description: 'The core rules of trend following: define the trend, enter, place stops, size positions and survive the long losing streaks the method brings.',
  },
  'en/etf-savings-plan-how-it-works': {
    title: 'ETF Savings Plan: How It Works, With Free Calculator',
    description: 'Monthly investing in ETFs explained with numbers: how to set it up, what it costs and what 20 years can do. Try the free savings plan calculator.',
  },
  'en/inflation-savings-purchasing-power-cash': {
    title: 'Inflation and Savings: How Much Value Your Cash Loses',
    description: 'How inflation erodes cash savings, with formulas for real value and real interest rates, and a free calculator to see your own purchasing power loss.',
  },
  'en/fixed-term-deposit-vs-easy-access-savings': {
    title: 'Fixed-Term Deposit vs Easy-Access Savings Account',
    description: 'Fixed-term or easy-access savings? Rates, penalties, rate risk and deposit protection compared, with a free calculator for net and real returns.',
  },
  'en/tools/trading-expectancy-calculator': {
    title: 'Trading Expectancy Calculator: Win Rate and Risk/Reward',
    description: 'Free trading expectancy calculator: combine win rate, average win and average loss to see what each trade is worth in R and your breakeven win rate.',
  },
};

export const seoFor = (lang, slug) => seoOverrides[`${lang}/${slug}`];
