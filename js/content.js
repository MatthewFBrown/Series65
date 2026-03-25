const UNITS = {

1: {
  title: "Types & Characteristics of Equity Securities",
  section: "Section I — Investment Vehicle Characteristics",
  description: "Common stock, preferred stock, rights, warrants, ADRs, and equity valuation methods.",
  concepts: [
    {
      title: "Common Stock",
      content: `
        <p><strong>Common stock</strong> represents an ownership interest in a corporation. Key rights include:</p>
        <ul>
          <li><strong>Voting rights</strong> — elect board of directors; approve major corporate actions</li>
          <li><strong>Residual claim</strong> — last in line during liquidation (after all creditors and preferred stockholders)</li>
          <li><strong>Preemptive rights</strong> — right to maintain proportional ownership when new shares are issued</li>
          <li><strong>Limited liability</strong> — maximum loss is the amount invested</li>
          <li><strong>Dividends</strong> — discretionary; declared by the board, not guaranteed</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Cumulative voting benefits minority shareholders by letting them concentrate votes. Statutory voting = one vote per share per candidate.</div>
      `
    },
    {
      title: "Preferred Stock",
      content: `
        <p><strong>Preferred stock</strong> is a hybrid — it has features of both stocks and bonds. Priority over common stock for dividends and in liquidation.</p>
        <ul>
          <li><strong>Cumulative preferred</strong> — skipped dividends accumulate (dividends in arrears) and must be paid before any common dividends</li>
          <li><strong>Non-cumulative preferred</strong> — missed dividends are lost forever</li>
          <li><strong>Convertible preferred</strong> — can be exchanged for common shares at a set conversion ratio</li>
          <li><strong>Callable preferred</strong> — issuer can redeem at a specified call price</li>
          <li><strong>Participating preferred</strong> — can receive extra dividends beyond the stated rate</li>
          <li><strong>Adjustable-rate preferred</strong> — dividend rate floats with market rates</li>
        </ul>
        <div class="key-point">Preferred stockholders generally have NO voting rights. They rank above common stockholders but below ALL creditors (bondholders).</div>
      `
    },
    {
      title: "Rights and Warrants",
      content: `
        <p><strong>Rights:</strong> Short-term privileges (typically 30–45 days) given to existing shareholders to buy newly issued shares at a discount to the current market price. They protect shareholders from dilution.</p>
        <p><strong>Warrants:</strong> Long-term options (can last years) issued by the company allowing the holder to purchase stock at a specified exercise price. Often attached to bonds or preferred stock as a "sweetener" to attract buyers.</p>
        <div class="key-point">Rights are issued at a discount to market. Warrants are typically issued at a premium to market price at issuance.</div>
      `
    },
    {
      title: "American Depositary Receipts (ADRs)",
      content: `
        <p><strong>ADRs</strong> are USD-denominated certificates representing shares in a foreign company, traded on U.S. exchanges. They allow U.S. investors to access foreign equities easily.</p>
        <ul>
          <li>Trades and pays dividends in U.S. dollars</li>
          <li>Still carries <strong>currency risk</strong> (exchange rate fluctuations) and <strong>political/country risk</strong></li>
          <li>Issued and sponsored by U.S. depositary banks (e.g., JPMorgan, Citibank)</li>
          <li>Subject to U.S. securities laws and SEC reporting requirements</li>
        </ul>
      `
    },
    {
      title: "Equity Valuation",
      content: `
        <p>Common valuation approaches tested on the Series 65:</p>
        <ul>
          <li><strong>P/E Ratio</strong> = Market Price ÷ EPS — how much investors pay per dollar of earnings</li>
          <li><strong>P/B Ratio</strong> = Market Price ÷ Book Value per Share</li>
          <li><strong>Dividend Discount Model (DDM / Gordon Growth Model)</strong></li>
        </ul>
        <div class="formula-box">DDM: P = D₁ ÷ (r − g)<br>D₁ = next year's dividend, r = required return, g = dividend growth rate</div>
        <ul>
          <li><strong>Intrinsic value > market price</strong> → undervalued → buy signal</li>
          <li><strong>Intrinsic value < market price</strong> → overvalued → sell signal</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> A high P/E means investors expect strong future growth. Value investors seek low P/E stocks.</div>
      `
    },
    {
      title: "Dividends and Corporate Actions",
      content: `
        <p>Key dividend dates:</p>
        <ul>
          <li><strong>Declaration date</strong> — board announces the dividend</li>
          <li><strong>Ex-dividend date</strong> — must own shares BEFORE this date to receive dividend; stock price typically drops by the dividend amount on this date</li>
          <li><strong>Record date</strong> — company identifies shareholders of record (2 days after ex-date)</li>
          <li><strong>Payment date</strong> — dividend is actually paid</li>
        </ul>
        <p><strong>Stock splits</strong> — increase shares outstanding, reduce price proportionally; does not change total market cap or investor wealth.</p>
        <p><strong>Stock dividends</strong> — paid in additional shares rather than cash; also does not change total wealth.</p>
      `
    }
  ],
  flashcards: [
    { term: "Common Stock", def: "Equity ownership in a corporation with voting rights, residual liquidation claim, and discretionary dividends." },
    { term: "Preferred Stock", def: "Equity security with priority over common stock for dividends and liquidation. Typically no voting rights. Hybrid of stock and bond characteristics." },
    { term: "Cumulative Preferred Stock", def: "Preferred stock where missed dividends accumulate and must be paid in full before any common dividends are paid." },
    { term: "Preemptive Right", def: "A shareholder's right to purchase new shares before the public to maintain their proportional ownership percentage." },
    { term: "Rights (Stock Rights)", def: "Short-term privileges (30–45 days) allowing existing shareholders to buy new shares at a discount to prevent dilution." },
    { term: "Warrants", def: "Long-term options issued by the company to buy stock at a specified price; often attached to bonds as a sweetener." },
    { term: "ADR", def: "American Depositary Receipt — USD-denominated certificate representing shares in a foreign company, traded on U.S. exchanges." },
    { term: "Dividend Discount Model (DDM)", def: "Stock valuation: P = D₁ ÷ (r − g). Values a stock as the present value of its future dividend stream." },
    { term: "Ex-Dividend Date", def: "The date on or after which a buyer does NOT receive the upcoming dividend. Must own shares before this date to qualify." },
    { term: "P/E Ratio", def: "Price-to-Earnings: market price per share ÷ EPS. Measures how much investors pay per dollar of earnings." },
    { term: "Convertible Preferred Stock", def: "Preferred stock that can be exchanged for a specified number of common shares at the holder's option." },
    { term: "Liquidation Priority", def: "Order of payment in bankruptcy: secured creditors → unsecured creditors → preferred stockholders → common stockholders." }
  ],
  quiz: [
    { q: "In a corporate liquidation, which claimant is paid LAST?", options: ["Secured bondholders", "Preferred stockholders", "Unsecured creditors", "Common stockholders"], answer: 3, explanation: "Common stockholders are residual owners — they receive whatever remains after all creditors and preferred stockholders are paid." },
    { q: "Cumulative preferred stock means that:", options: ["Dividends grow at a cumulative rate", "Unpaid dividends accumulate and must be paid before any common dividends", "The stock converts to more shares over time", "Dividends are paid quarterly and compounded"], answer: 1, explanation: "With cumulative preferred, any missed dividends go into arrears and must be fully paid before common stockholders receive anything." },
    { q: "An investor must own stock BEFORE which date to receive a declared dividend?", options: ["Declaration date", "Record date", "Ex-dividend date", "Payment date"], answer: 2, explanation: "To receive the dividend, shares must be purchased before the ex-dividend date. Buying on or after the ex-date means you will NOT receive the dividend." },
    { q: "Using the DDM, a stock paying a $3 dividend next year with a required return of 10% and growth rate of 4% is worth:", options: ["$30", "$50", "$75", "$100"], answer: 1, explanation: "P = D₁ ÷ (r − g) = $3 ÷ (0.10 − 0.04) = $3 ÷ 0.06 = $50." },
    { q: "Warrants differ from rights in that warrants:", options: ["Are issued at a discount to market price", "Are short-term instruments lasting 30–45 days", "Are long-term instruments often attached to bonds as sweeteners", "Give holders voting rights"], answer: 2, explanation: "Warrants are long-term options (sometimes years) to buy stock at a set price, commonly issued with bonds. Rights are short-term (30–45 days) and issued at a discount." },
    { q: "An ADR (American Depositary Receipt) allows U.S. investors to:", options: ["Avoid all foreign taxes", "Invest in foreign companies via USD-denominated certificates on U.S. exchanges", "Eliminate currency risk on foreign investments", "Access foreign bonds only"], answer: 1, explanation: "ADRs represent foreign company shares, denominated in USD, traded on U.S. exchanges. Currency and country risk remain." },
    { q: "Which type of preferred stock can miss a dividend payment with NO obligation to pay it later?", options: ["Cumulative preferred", "Non-cumulative preferred", "Convertible preferred", "Participating preferred"], answer: 1, explanation: "Non-cumulative preferred stockholders lose any missed dividend permanently — it does not accumulate as an obligation." },
    { q: "A stock split of 2-for-1 results in:", options: ["Double the share price and half the shares", "Half the share price and double the shares", "No change in share price or number of shares", "An increase in total market capitalization"], answer: 1, explanation: "A 2-for-1 split doubles shares outstanding and halves the price. Total market cap and shareholder wealth are unchanged." },
    { q: "Cumulative voting primarily benefits:", options: ["Majority shareholders", "The board of directors", "Minority shareholders", "Corporate bondholders"], answer: 2, explanation: "Cumulative voting allows minority shareholders to concentrate all their votes on one candidate, improving their chances of electing a board representative." },
    { q: "A high P/E ratio generally indicates that:", options: ["The stock is definitely overvalued", "Investors expect strong future earnings growth", "The company pays a large dividend", "The stock has low risk"], answer: 1, explanation: "A high P/E means investors pay a premium for each dollar of current earnings, typically because they expect high future growth." }
  ]
},

2: {
  title: "Types & Characteristics of Fixed Income Securities",
  section: "Section I — Investment Vehicle Characteristics",
  description: "Bond fundamentals, types of bonds, pricing, yields, duration, and credit ratings.",
  concepts: [
    {
      title: "Bond Basics",
      content: `
        <p>A <strong>bond</strong> is a debt instrument. The issuer borrows and promises to repay principal at maturity plus periodic interest (coupon payments).</p>
        <ul>
          <li><strong>Par value (face value)</strong> — principal amount, typically $1,000</li>
          <li><strong>Coupon rate</strong> — annual interest rate stated on the bond</li>
          <li><strong>Coupon payment</strong> = Par × Coupon rate (paid semi-annually for most bonds)</li>
          <li><strong>Maturity</strong> — when principal is repaid</li>
          <li><strong>Indenture</strong> — legal contract specifying all bond terms</li>
        </ul>
        <div class="key-point">Bond prices and interest rates move in OPPOSITE directions. This is the most important bond relationship.</div>
      `
    },
    {
      title: "Bond Pricing",
      content: `
        <ul>
          <li><strong>Premium bond</strong> — price > par; occurs when coupon rate > current market rate</li>
          <li><strong>Discount bond</strong> — price < par; occurs when coupon rate < current market rate</li>
          <li><strong>Par bond</strong> — price = par; coupon rate = current market rate</li>
        </ul>
        <div class="key-point">Longer maturity = greater price sensitivity to rate changes. Zero-coupon bonds have the highest price sensitivity.</div>
        <div class="exam-tip"><strong>Exam Tip:</strong> All bonds converge to par value at maturity regardless of their current market price.</div>
      `
    },
    {
      title: "Types of Yields",
      content: `
        <div class="formula-box">Nominal Yield = Coupon Rate (printed on the bond)<br><br>Current Yield = Annual Coupon ÷ Current Market Price<br><br>Yield to Maturity (YTM) = Total return if held to maturity<br><br>Yield to Call (YTC) = Total return if bond is called at first call date</div>
        <div class="key-point">Discount bond: Nominal Yield &lt; Current Yield &lt; YTM<br>Premium bond: Nominal Yield &gt; Current Yield &gt; YTM</div>
        <div class="exam-tip"><strong>Exam Tip:</strong> YTM is the most comprehensive yield measure. It assumes all coupons are reinvested at the YTM rate.</div>
      `
    },
    {
      title: "Duration",
      content: `
        <p><strong>Duration</strong> measures interest rate sensitivity — how much a bond's price changes when rates change.</p>
        <div class="formula-box">% Change in Price ≈ −Duration × Change in Yield</div>
        <ul>
          <li>Zero-coupon bonds have duration equal to their maturity (highest sensitivity)</li>
          <li>Longer maturity → higher duration</li>
          <li>Lower coupon → higher duration</li>
          <li><strong>Convexity</strong> — duration is an approximation; convexity accounts for the curvature in the price/yield relationship</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> A bond with duration of 6 loses approximately 6% in price if rates rise 1%.</div>
      `
    },
    {
      title: "Types of Bonds",
      content: `
        <p><strong>U.S. Treasury:</strong></p>
        <ul>
          <li>T-Bills (≤1 yr, sold at discount), T-Notes (2–10 yr), T-Bonds (20–30 yr), TIPS (inflation-adjusted principal)</li>
          <li>Interest: federal taxable, state/local exempt</li>
        </ul>
        <p><strong>Municipal Bonds:</strong></p>
        <ul>
          <li><strong>GO bonds</strong> — backed by taxing power</li>
          <li><strong>Revenue bonds</strong> — backed by project revenues; higher risk than GO</li>
          <li>Interest: federal tax-exempt; may be state exempt for in-state investors</li>
        </ul>
        <p><strong>Corporate Bonds:</strong></p>
        <ul>
          <li>Secured (mortgage bonds) vs. unsecured (debentures)</li>
          <li>Convertible bonds — can convert to common stock</li>
          <li>Callable bonds — issuer can redeem early (call risk)</li>
          <li>High-yield/junk — rated below BBB−/Baa3</li>
        </ul>
      `
    },
    {
      title: "Credit Ratings and Risk",
      content: `
        <p>Rating agencies (Moody's, S&P, Fitch) assess credit quality:</p>
        <ul>
          <li><strong>Investment grade:</strong> BBB−/Baa3 and above — lower yield, lower risk</li>
          <li><strong>High yield (junk):</strong> below BBB−/Baa3 — higher yield, higher default risk</li>
          <li><strong>Credit spread</strong> — yield difference between corporate bond and equivalent Treasury; compensation for default risk</li>
        </ul>
        <div class="key-point">Wider credit spreads = more perceived credit risk. Spreads widen during economic downturns.</div>
      `
    }
  ],
  flashcards: [
    { term: "Par Value", def: "The face value of a bond (typically $1,000) repaid at maturity." },
    { term: "Coupon Rate", def: "The annual interest rate stated on a bond, expressed as a percentage of par value." },
    { term: "Yield to Maturity (YTM)", def: "The total return earned on a bond if purchased today and held to maturity; the most comprehensive yield measure." },
    { term: "Current Yield", def: "Annual coupon payment divided by the bond's current market price." },
    { term: "Duration", def: "Measure of a bond's price sensitivity to interest rate changes. Higher duration = more interest rate risk." },
    { term: "Premium Bond", def: "A bond trading above par value because its coupon rate exceeds current market interest rates." },
    { term: "Discount Bond", def: "A bond trading below par value because its coupon rate is below current market interest rates." },
    { term: "General Obligation (GO) Bond", def: "A municipal bond backed by the full taxing power of the issuing government." },
    { term: "Revenue Bond", def: "A municipal bond backed solely by revenues from a specific project (toll road, airport, etc.)." },
    { term: "Debenture", def: "An unsecured corporate bond backed only by the issuer's general creditworthiness — no specific collateral." },
    { term: "TIPS", def: "Treasury Inflation-Protected Securities — principal adjusts with CPI changes to protect against inflation." },
    { term: "Convertible Bond", def: "A corporate bond that can be converted into common shares at the holder's option at a set conversion ratio." },
    { term: "Call Risk", def: "The risk that an issuer will redeem a bond before maturity, typically when rates fall, forcing reinvestment at lower rates." },
    { term: "Credit Spread", def: "The yield difference between a corporate bond and a comparable Treasury; reflects compensation for credit/default risk." }
  ],
  quiz: [
    { q: "When market interest rates rise, existing bond prices will:", options: ["Rise", "Fall", "Stay the same", "Rise then fall"], answer: 1, explanation: "Bond prices and interest rates move inversely. Rising rates make existing lower-coupon bonds less attractive, so their prices decline." },
    { q: "A bond has a coupon rate of 5% and is trading at $800 (par = $1,000). Its current yield is:", options: ["5.0%", "6.25%", "4.0%", "8.0%"], answer: 1, explanation: "Current Yield = Annual Coupon ÷ Price = $50 ÷ $800 = 6.25%." },
    { q: "For a bond trading at a discount, which yield relationship is correct?", options: ["Nominal yield > Current yield > YTM", "Nominal yield < Current yield < YTM", "All yields are equal", "YTM < Nominal yield"], answer: 1, explanation: "Discount bond hierarchy: Nominal (coupon) < Current yield < YTM. The yields increase as you account for more factors." },
    { q: "Which bond has the GREATEST price sensitivity to interest rate changes?", options: ["A 2-year bond with a 6% coupon", "A 10-year bond with a 6% coupon", "A 30-year zero-coupon bond", "A 30-year bond with an 8% coupon"], answer: 2, explanation: "Zero-coupon bonds have duration equal to their full maturity, giving them the highest price sensitivity to rate changes." },
    { q: "Municipal bond interest is generally:", options: ["Fully taxable at all levels", "Exempt from federal income tax", "Exempt from state taxes only", "Exempt from all taxes for all investors"], answer: 1, explanation: "Municipal bond interest is exempt from federal income tax. It may also be exempt from state taxes for residents of the issuing state." },
    { q: "A general obligation (GO) municipal bond is backed by:", options: ["Revenues from a specific project", "The full faith, credit, and taxing power of the issuer", "Federal government guarantees", "Real estate collateral"], answer: 1, explanation: "GO bonds are secured by the issuer's power to levy taxes, making them generally safer than revenue bonds." },
    { q: "A bond rated BB by S&P is classified as:", options: ["Investment grade", "High yield / junk", "Treasury equivalent", "AAA rated"], answer: 1, explanation: "Investment grade requires at least BBB− (S&P) or Baa3 (Moody's). BB is below that threshold — high yield or junk." },
    { q: "Call risk primarily hurts bondholders because:", options: ["It extends the bond's maturity", "It forces reinvestment at lower rates when the bond is called during a rate decline", "It increases credit risk", "It reduces the coupon rate"], answer: 1, explanation: "Issuers call bonds when rates fall. The investor gets principal back but must reinvest at the now-lower prevailing rates." },
    { q: "TIPS protect investors from inflation by:", options: ["Paying a higher coupon when inflation rises", "Adjusting the principal value based on changes in CPI", "Guaranteeing a minimum 5% real return", "Linking coupon payments to the federal funds rate"], answer: 1, explanation: "TIPS' principal increases with CPI inflation. Since the coupon is a fixed % of principal, the dollar coupon payment also rises with inflation." },
    { q: "A debenture is best described as:", options: ["A secured bond backed by specific assets", "An equity security convertible to bonds", "An unsecured bond backed only by the issuer's creditworthiness", "A government-guaranteed bond"], answer: 2, explanation: "Debentures have no collateral — holders rely solely on the issuer's ability to pay. They rank below secured bondholders in liquidation." }
  ]
},

3: {
  title: "Pooled Investments",
  section: "Section I — Investment Vehicle Characteristics",
  description: "Mutual funds, ETFs, closed-end funds, UITs, REITs, hedge funds, and other pooled vehicles.",
  concepts: [
    {
      title: "Mutual Funds (Open-End Investment Companies)",
      content: `
        <p>Mutual funds continuously issue and redeem shares at <strong>NAV (Net Asset Value)</strong>, calculated once daily after the market closes.</p>
        <div class="formula-box">NAV = (Total Assets − Liabilities) ÷ Shares Outstanding</div>
        <ul>
          <li><strong>Load funds</strong> — charge a sales commission
            <ul>
              <li>Front-end load (Class A) — charged at purchase; reduces amount invested</li>
              <li>Back-end load/CDSC (Class B) — charged upon redemption; typically declines over time</li>
              <li>Level load (Class C) — annual 12b-1 fee; no front-end load</li>
            </ul>
          </li>
          <li><strong>No-load funds</strong> — no sales commission; sold directly</li>
          <li><strong>12b-1 fees</strong> — annual fees charged by the fund for marketing and distribution expenses; included in expense ratio</li>
          <li><strong>Breakpoints</strong> — volume discounts on front-end loads at certain investment levels</li>
          <li><strong>Letter of intent (LOI)</strong> — allows investors to qualify for breakpoints over 13 months</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Mutual funds are redeemed at NAV, not at a market price. They can only be bought/sold at end-of-day NAV.</div>
      `
    },
    {
      title: "Exchange-Traded Funds (ETFs)",
      content: `
        <p><strong>ETFs</strong> trade on exchanges throughout the day like stocks, but represent a basket of securities (usually tracking an index).</p>
        <ul>
          <li>Price fluctuates intraday based on supply and demand (can trade at premium or discount to NAV)</li>
          <li>Generally more tax-efficient than mutual funds (in-kind creation/redemption process)</li>
          <li>Lower expense ratios than actively managed mutual funds</li>
          <li>Can be sold short, bought on margin, and use limit/stop orders</li>
          <li><strong>Authorized participants</strong> — large institutions that create/redeem ETF shares in-kind</li>
        </ul>
        <div class="key-point">Unlike mutual funds, ETFs trade all day at market prices. Unlike closed-end funds, ETFs have a mechanism to keep price close to NAV.</div>
      `
    },
    {
      title: "Closed-End Funds",
      content: `
        <p><strong>Closed-end funds</strong> issue a fixed number of shares in an IPO, then trade on exchanges like stocks.</p>
        <ul>
          <li>Price determined by supply and demand — can trade at a <strong>premium or discount to NAV</strong></li>
          <li>Unlike open-end funds, the fund does NOT redeem shares — investors sell to other investors on the exchange</li>
          <li>Can use leverage (borrow) to enhance returns</li>
          <li>Managed portfolio (not necessarily passive)</li>
        </ul>
      `
    },
    {
      title: "Unit Investment Trusts (UITs)",
      content: `
        <p><strong>UITs</strong> hold a fixed, unmanaged portfolio of securities that does not change during the life of the trust.</p>
        <ul>
          <li>Issued with a set termination date</li>
          <li>No active portfolio management — no investment adviser making ongoing decisions</li>
          <li>Investors can redeem shares (units) at NAV</li>
          <li>Common examples: bond UITs, defined-portfolio equity UITs</li>
        </ul>
      `
    },
    {
      title: "REITs and DPPs",
      content: `
        <p><strong>REITs (Real Estate Investment Trusts)</strong> — pool investor money to invest in real estate or mortgages.</p>
        <ul>
          <li>Must distribute at least <strong>90% of taxable income</strong> as dividends to qualify for pass-through tax treatment</li>
          <li>Equity REITs — own and operate properties</li>
          <li>Mortgage REITs — invest in mortgages/MBS</li>
          <li>Hybrid REITs — both</li>
          <li>Traded REITs are liquid; non-traded REITs are illiquid</li>
        </ul>
        <p><strong>DPPs (Direct Participation Programs)</strong> — limited partnerships that pass income/losses directly to investors.</p>
        <ul>
          <li>Illiquid — no secondary market</li>
          <li>Types: real estate, oil & gas, equipment leasing</li>
          <li>General partner manages; limited partners have limited liability</li>
        </ul>
      `
    },
    {
      title: "Hedge Funds",
      content: `
        <p><strong>Hedge funds</strong> are private, unregistered investment pools for sophisticated/accredited investors.</p>
        <ul>
          <li>Exempt from Investment Company Act registration (Rule 3c-1 or 3c-7)</li>
          <li>Use leverage, short selling, derivatives, and complex strategies</li>
          <li>Typical fee structure: <strong>"2 and 20"</strong> — 2% management fee + 20% of profits</li>
          <li>Lock-up periods — investors cannot redeem for a set period</li>
          <li>Require investors to be <strong>accredited</strong> (net worth > $1M excluding primary home, or income > $200K/$300K joint)</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "NAV (Net Asset Value)", def: "Per-share value of a mutual fund: (Total Assets − Liabilities) ÷ Shares Outstanding. Calculated once daily after market close." },
    { term: "Open-End Fund (Mutual Fund)", def: "Investment company that continuously issues and redeems shares at NAV. No fixed number of shares." },
    { term: "Closed-End Fund", def: "Investment company with a fixed number of shares that trade on exchanges; can trade at a premium or discount to NAV." },
    { term: "ETF (Exchange-Traded Fund)", def: "A fund that trades on an exchange throughout the day like a stock, typically tracking an index. More tax-efficient than mutual funds." },
    { term: "12b-1 Fee", def: "Annual fee charged by a mutual fund for marketing/distribution expenses; included in the fund's expense ratio." },
    { term: "Breakpoint", def: "A dollar threshold at which a mutual fund's front-end sales load is reduced; a volume discount." },
    { term: "Letter of Intent (LOI)", def: "An agreement allowing an investor 13 months to reach a breakpoint and receive the reduced sales load retroactively." },
    { term: "UIT (Unit Investment Trust)", def: "A fixed, unmanaged portfolio of securities with a set termination date. No active management after creation." },
    { term: "REIT", def: "Real Estate Investment Trust — pools investor capital to own/finance real estate. Must distribute 90%+ of taxable income to shareholders." },
    { term: "DPP (Direct Participation Program)", def: "A limited partnership that passes income, losses, and tax benefits directly to investors. Illiquid, no secondary market." },
    { term: "Hedge Fund", def: "Private, unregistered investment pool for accredited investors using complex strategies (leverage, short selling, derivatives). Typical fee: 2% + 20% of profits." },
    { term: "Accredited Investor", def: "Individual with net worth > $1M (excluding primary residence) or income > $200K ($300K joint). Required for many private placements and hedge funds." }
  ],
  quiz: [
    { q: "A mutual fund's NAV is calculated:", options: ["Continuously throughout the trading day", "Once daily after the market closes", "Weekly on Fridays", "Only when investors request redemption"], answer: 1, explanation: "Mutual funds (open-end funds) calculate NAV once per day after the market closes, and all orders placed that day are executed at that end-of-day NAV." },
    { q: "An ETF differs from an open-end mutual fund in that ETFs:", options: ["Only invest in bonds", "Trade continuously on exchanges at market prices throughout the day", "Are always actively managed", "Cannot be purchased through a broker"], answer: 1, explanation: "ETFs trade on exchanges throughout the day like stocks, while mutual fund orders execute only at end-of-day NAV." },
    { q: "A closed-end fund trades at a discount to NAV. This means:", options: ["The fund is about to be liquidated", "The market price is below the fund's per-share asset value", "The fund has negative returns", "Investors can redeem shares at NAV directly from the fund"], answer: 1, explanation: "Closed-end funds trade on exchanges and can trade above (premium) or below (discount) NAV based on supply and demand." },
    { q: "REITs must distribute at least what percentage of taxable income to maintain their tax status?", options: ["50%", "75%", "90%", "100%"], answer: 2, explanation: "REITs must distribute at least 90% of taxable income as dividends to qualify for pass-through tax treatment (no corporate-level tax)." },
    { q: "A Class A mutual fund share is characterized by:", options: ["A back-end sales charge upon redemption", "A front-end sales load paid at purchase", "An annual level load with no front or back-end charge", "No sales charge of any kind"], answer: 1, explanation: "Class A shares charge a front-end load — a sales commission deducted from the initial investment at purchase." },
    { q: "A hedge fund investor who is subject to a lock-up period:", options: ["Cannot invest more than $10,000", "Cannot redeem their investment for a specified period after investing", "Must hold their investment until age 59½", "Is guaranteed a minimum return"], answer: 1, explanation: "Lock-up periods prevent hedge fund investors from redeeming their shares for a set period, giving the fund manager time to execute strategies." },
    { q: "Which of the following is true about Unit Investment Trusts (UITs)?", options: ["They are actively managed", "They have a fixed, unmanaged portfolio and a set termination date", "Shares trade on an exchange throughout the day", "They require investors to be accredited"], answer: 1, explanation: "UITs hold a fixed, unmanaged portfolio — no investment adviser makes ongoing decisions. They have a specific termination date." },
    { q: "A breakpoint in mutual fund investing refers to:", options: ["The point at which a fund stops accepting new investors", "An investment threshold that qualifies for a reduced front-end sales load", "The maximum loss a fund can sustain", "A fee charged when the fund underperforms its benchmark"], answer: 1, explanation: "Breakpoints are dollar thresholds at which the front-end sales load percentage decreases — a volume discount for larger investments." },
    { q: "DPPs (Direct Participation Programs) are best described as:", options: ["Highly liquid exchange-traded securities", "Limited partnerships that pass income and losses directly to investors", "Government-guaranteed investment vehicles", "Mutual funds focused on real estate"], answer: 1, explanation: "DPPs are limited partnerships. Gains, losses, and tax benefits flow directly (pass through) to the limited partner investors. They are illiquid." },
    { q: "The typical hedge fund fee structure known as '2 and 20' refers to:", options: ["2% front-end load and 20% back-end load", "2% annual management fee and 20% of profits as a performance fee", "2 years lock-up and 20% minimum return guarantee", "2% commission and 20% tax rate"], answer: 1, explanation: "'2 and 20' = 2% annual management fee on assets + 20% of any investment profits as an incentive/performance fee." }
  ]
},

4: {
  title: "Types & Characteristics of Derivative Securities",
  section: "Section I — Investment Vehicle Characteristics",
  description: "Options, futures, forwards, and swaps — how they work, terminology, and basic strategies.",
  concepts: [
    {
      title: "Options Basics",
      content: `
        <p>An <strong>option</strong> is a contract giving the buyer the RIGHT (not obligation) to buy or sell an underlying asset at a specified price before or on a specified date.</p>
        <ul>
          <li><strong>Call option</strong> — right to BUY the underlying at the strike price</li>
          <li><strong>Put option</strong> — right to SELL the underlying at the strike price</li>
          <li><strong>Strike price (exercise price)</strong> — the price at which the option can be exercised</li>
          <li><strong>Premium</strong> — the price paid for the option (the cost to the buyer; income to the seller/writer)</li>
          <li><strong>Expiration date</strong> — the last date the option can be exercised</li>
          <li><strong>American option</strong> — can be exercised any time before expiration</li>
          <li><strong>European option</strong> — can only be exercised at expiration</li>
        </ul>
        <div class="key-point">Option buyers have rights. Option sellers (writers) have obligations. Sellers receive the premium upfront.</div>
      `
    },
    {
      title: "Option Positions and Payoffs",
      content: `
        <ul>
          <li><strong>Long call</strong> — bullish; profit if price rises above strike + premium</li>
          <li><strong>Long put</strong> — bearish; profit if price falls below strike − premium</li>
          <li><strong>Short call (covered or naked)</strong> — bearish/neutral; keep premium if price stays below strike</li>
          <li><strong>Short put</strong> — bullish/neutral; keep premium if price stays above strike</li>
        </ul>
        <div class="formula-box">Call breakeven = Strike Price + Premium Paid<br>Put breakeven = Strike Price − Premium Paid</div>
        <div class="key-point">Maximum loss for an option buyer = premium paid. Maximum gain is theoretically unlimited (calls) or strike minus premium (puts).</div>
      `
    },
    {
      title: "Hedging with Options",
      content: `
        <ul>
          <li><strong>Protective put</strong> — long stock + long put = limits downside while preserving upside; like buying insurance on a stock</li>
          <li><strong>Covered call</strong> — long stock + short call = generates income (premium) but caps upside; reduces cost basis</li>
          <li><strong>Collar</strong> — long stock + long put + short call = limits both downside and upside</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> A portfolio manager expecting a short-term market decline can BUY PUT options to hedge the portfolio without selling the stocks.</div>
      `
    },
    {
      title: "Futures and Forwards",
      content: `
        <p><strong>Futures</strong> — standardized contracts traded on exchanges obligating both parties to buy/sell an asset at a set price on a future date.</p>
        <p><strong>Forwards</strong> — customized, OTC (over-the-counter) contracts between two parties; more counterparty risk than futures.</p>
        <ul>
          <li>Both futures and forwards create an OBLIGATION (unlike options which create a right)</li>
          <li>Futures are marked to market daily; require margin accounts</li>
          <li>Used by hedgers (reducing risk) and speculators (accepting risk for potential profit)</li>
          <li>Common underlying assets: commodities, currencies, interest rates, stock indices</li>
        </ul>
      `
    },
    {
      title: "Swaps",
      content: `
        <p><strong>Swaps</strong> are OTC agreements to exchange cash flows over time.</p>
        <ul>
          <li><strong>Interest rate swap</strong> — most common; exchange fixed rate payments for floating rate payments (or vice versa)</li>
          <li><strong>Currency swap</strong> — exchange principal and interest payments in different currencies</li>
          <li><strong>Credit default swap (CDS)</strong> — buyer pays periodic premiums; seller pays if a specified bond defaults; similar to insurance on a bond</li>
        </ul>
        <div class="key-point">Swaps are OTC derivatives — customized, not exchange-traded, and carry counterparty risk.</div>
      `
    }
  ],
  flashcards: [
    { term: "Call Option", def: "Gives the buyer the RIGHT (not obligation) to BUY the underlying asset at the strike price before expiration." },
    { term: "Put Option", def: "Gives the buyer the RIGHT (not obligation) to SELL the underlying asset at the strike price before expiration." },
    { term: "Option Premium", def: "The price paid by the option buyer to the seller/writer for the rights granted by the option contract." },
    { term: "Strike Price", def: "The fixed price at which an option holder can buy (call) or sell (put) the underlying asset." },
    { term: "Protective Put", def: "Long stock + long put option. Limits downside losses while preserving upside potential. Acts as portfolio insurance." },
    { term: "Covered Call", def: "Long stock + short call option. Generates premium income but caps upside potential above the strike price." },
    { term: "Breakeven (Call)", def: "Strike Price + Premium Paid. The stock price at which the call buyer neither profits nor loses." },
    { term: "Breakeven (Put)", def: "Strike Price − Premium Paid. The stock price at which the put buyer neither profits nor loses." },
    { term: "Futures Contract", def: "A standardized, exchange-traded contract obligating both parties to buy/sell an asset at a specified price on a future date." },
    { term: "Forward Contract", def: "A customized OTC agreement to buy/sell an asset at a set price on a future date. More counterparty risk than futures." },
    { term: "Interest Rate Swap", def: "An OTC agreement to exchange fixed-rate interest payments for floating-rate payments (or vice versa)." },
    { term: "Credit Default Swap (CDS)", def: "An OTC derivative where the buyer pays periodic premiums and receives payment if a specified bond defaults; acts like bond insurance." }
  ],
  quiz: [
    { q: "An investor buys a call option with a strike price of $50 and pays a $3 premium. The breakeven price is:", options: ["$47", "$50", "$53", "$56"], answer: 2, explanation: "Call breakeven = Strike + Premium = $50 + $3 = $53. The stock must rise above $53 for the investor to profit." },
    { q: "A protective put strategy involves:", options: ["Selling a put option against a short stock position", "Buying a put option while holding the underlying stock to limit downside risk", "Selling both a call and a put at the same strike price", "Buying a call to offset a short put position"], answer: 1, explanation: "A protective put = long stock + long put. The put provides downside protection like insurance while the investor keeps upside exposure." },
    { q: "An investor writes (sells) a covered call. This strategy:", options: ["Provides unlimited upside potential", "Generates premium income but caps the upside on the stock", "Protects fully against a stock price decline", "Requires no underlying stock position"], answer: 1, explanation: "A covered call = long stock + short call. The investor collects the premium but agrees to sell the stock at the strike price if exercised, capping upside." },
    { q: "Which position has UNLIMITED maximum loss potential?", options: ["Long call", "Long put", "Short (naked) call", "Short put"], answer: 2, explanation: "A naked (uncovered) short call has theoretically unlimited loss because the stock price can rise indefinitely and the seller must deliver shares at the (lower) strike price." },
    { q: "Futures contracts differ from options in that futures:", options: ["Give the buyer a right but not an obligation", "Create an obligation for both buyer and seller", "Are traded OTC and are not standardized", "Only apply to equity securities"], answer: 1, explanation: "Options give the buyer a right; futures create an obligation for both the buyer and seller to complete the transaction." },
    { q: "A portfolio manager holding a large stock portfolio and worried about a short-term decline would most likely:", options: ["Buy call options on the portfolio", "Sell futures on the underlying index", "Write covered calls on each stock", "Buy forward contracts"], answer: 1, explanation: "Selling (shorting) futures on a stock index locks in a price and hedges against a decline in the portfolio. Alternatively, buying put options also works." },
    { q: "An interest rate swap most commonly involves:", options: ["Swapping stock dividends for bond coupons", "Exchanging fixed-rate interest payments for floating-rate payments", "Trading currencies between two countries", "Exchanging principal amounts of bonds"], answer: 1, explanation: "Interest rate swaps allow parties to exchange fixed-rate and floating-rate payments, helping manage interest rate exposure." },
    { q: "A put option with a strike price of $40 is purchased for a $2 premium. Maximum profit occurs when:", options: ["The stock rises to $42", "The stock falls to $0 (maximum profit = $38)", "The stock stays at $40", "The stock rises above $42"], answer: 1, explanation: "A put profits as the stock falls. Maximum profit = Strike − Premium = $40 − $2 = $38 (if stock goes to zero)." },
    { q: "Credit default swaps (CDS) are best described as:", options: ["A way to exchange fixed and floating interest rates", "Insurance-like contracts where the seller pays if a bond defaults", "Futures contracts on creditworthiness", "Exchange-traded derivatives on Treasury bonds"], answer: 1, explanation: "A CDS is like insurance on a bond — the buyer pays premiums; the seller compensates the buyer if the referenced bond defaults." },
    { q: "Which of the following is true about American vs. European options?", options: ["American options can only be exercised at expiration", "European options can be exercised any time before expiration", "American options can be exercised any time before or at expiration", "Both types can only be exercised at expiration"], answer: 2, explanation: "American options can be exercised at any time up to and including expiration. European options can only be exercised at expiration." }
  ]
},

5: {
  title: "Alternative Investments and Other Assets",
  section: "Section I — Investment Vehicle Characteristics",
  description: "Real estate, commodities, private equity, hedge funds, structured products, and other non-traditional investments.",
  concepts: [
    {
      title: "Real Estate Investments",
      content: `
        <ul>
          <li><strong>Direct ownership</strong> — buying property; illiquid, requires management, potential for appreciation and rental income</li>
          <li><strong>REITs</strong> — liquid real estate exposure through exchange-traded trusts; must distribute 90%+ of taxable income</li>
          <li><strong>Real estate limited partnerships (DPPs)</strong> — illiquid, pass-through tax treatment</li>
          <li><strong>Mortgage-backed securities (MBS)</strong> — bonds backed by pools of mortgages; subject to prepayment and extension risk</li>
        </ul>
      `
    },
    {
      title: "Commodities",
      content: `
        <p>Physical goods such as gold, oil, agricultural products, and metals. Investors gain exposure through:</p>
        <ul>
          <li>Direct ownership of physical commodity</li>
          <li>Commodity futures contracts</li>
          <li>Commodity ETFs or mutual funds</li>
          <li>Shares of commodity-producing companies</li>
        </ul>
        <div class="key-point">Commodities often have LOW or NEGATIVE correlation with stocks and bonds, making them useful for diversification. Gold is often used as an inflation hedge.</div>
      `
    },
    {
      title: "Private Equity and Venture Capital",
      content: `
        <ul>
          <li><strong>Private equity (PE)</strong> — investments in private (non-public) companies; typically includes buyouts and restructuring</li>
          <li><strong>Venture capital (VC)</strong> — early-stage investment in startup companies with high growth potential and high risk</li>
          <li>Both are illiquid, long-term, and restricted to <strong>accredited/qualified investors</strong></li>
          <li>Investors include institutional investors, endowments, and high-net-worth individuals</li>
        </ul>
      `
    },
    {
      title: "Structured Products",
      content: `
        <p><strong>Structured products</strong> combine a bond (for principal protection) with a derivative (for upside participation).</p>
        <ul>
          <li><strong>Principal-protected notes</strong> — guarantee return of principal at maturity; limit upside</li>
          <li><strong>Equity-linked notes</strong> — returns tied to performance of an equity index</li>
          <li>Generally illiquid, complex, and not suitable for all investors</li>
          <li>Credit risk of the issuing institution</li>
        </ul>
      `
    },
    {
      title: "Other Alternative Assets",
      content: `
        <ul>
          <li><strong>Currencies (Forex)</strong> — exchange rate speculation or hedging; 24-hour global market; highly liquid</li>
          <li><strong>Collectibles</strong> — art, wine, stamps; highly illiquid, no income, subjective valuation</li>
          <li><strong>Cryptocurrencies</strong> — highly speculative, volatile, and largely unregulated digital assets</li>
          <li><strong>Infrastructure investments</strong> — toll roads, airports, utilities; stable cash flows, inflation-linked</li>
        </ul>
        <div class="key-point">Alternative investments typically offer: higher potential returns, lower correlation with traditional assets, but also lower liquidity, higher fees, and less transparency.</div>
      `
    }
  ],
  flashcards: [
    { term: "Alternative Investment", def: "Any investment outside traditional stocks, bonds, and cash. Includes real estate, commodities, private equity, hedge funds, and structured products." },
    { term: "Private Equity", def: "Investment in private (non-publicly traded) companies, often involving buyouts or restructuring. Illiquid, for accredited investors." },
    { term: "Venture Capital", def: "Early-stage investment in startup companies with high growth potential and high risk. Illiquid and restricted to accredited investors." },
    { term: "Commodities", def: "Physical goods (gold, oil, grains) traded in spot or futures markets. Often used for diversification and inflation hedging." },
    { term: "Structured Product", def: "A pre-packaged investment combining a bond (principal protection) with a derivative (market participation). Illiquid and complex." },
    { term: "Principal-Protected Note", def: "A structured product guaranteeing return of principal at maturity while offering participation in market upside." },
    { term: "Infrastructure Investment", def: "Investment in physical systems (toll roads, airports, utilities) providing stable, often inflation-linked cash flows." },
    { term: "Correlation", def: "Statistical measure of how two assets move together (-1 to +1). Low or negative correlation improves portfolio diversification." }
  ],
  quiz: [
    { q: "Which of the following alternative investments is generally the MOST liquid?", options: ["Direct real estate ownership", "Private equity fund", "Exchange-traded commodity ETF", "Venture capital investment"], answer: 2, explanation: "A commodity ETF trades on an exchange throughout the day and is highly liquid. Direct real estate, PE, and VC are all illiquid." },
    { q: "Commodities are often included in portfolios primarily because:", options: ["They always outperform stocks", "They provide guaranteed income", "They have low or negative correlation with stocks and bonds, improving diversification", "They are insured by the FDIC"], answer: 2, explanation: "The main benefit of commodities is diversification — they tend to have low or negative correlation with traditional stocks and bonds." },
    { q: "Venture capital differs from private equity in that venture capital typically:", options: ["Invests in large, established companies", "Focuses on early-stage startup companies with high growth potential", "Is available to retail investors", "Invests in publicly traded companies"], answer: 1, explanation: "Venture capital targets early-stage startups with high growth potential (and high risk). Private equity typically focuses on more mature private companies." },
    { q: "A structured product combining a zero-coupon bond with a call option would best be described as:", options: ["A hedge fund", "A principal-protected note", "A commodity futures contract", "A convertible bond"], answer: 1, explanation: "The zero-coupon bond guarantees return of principal at maturity; the call option provides upside participation — together they form a principal-protected note." },
    { q: "Which of the following is a key DISADVANTAGE of most alternative investments?", options: ["High correlation with stocks", "Low potential returns", "Illiquidity and higher fees", "Too many regulatory requirements"], answer: 2, explanation: "Alternative investments typically feature illiquidity (hard to sell), higher fees, and less transparency compared to traditional investments." },
    { q: "Gold is often used as:", options: ["A primary income-producing asset", "A hedge against inflation and economic uncertainty", "A substitute for government bonds", "A high-yield investment"], answer: 1, explanation: "Gold is a classic inflation hedge and 'safe haven' asset. It produces no income but tends to hold value during inflationary periods and market crises." },
    { q: "Accredited investor status is required for which type of investment?", options: ["ETFs", "Municipal bonds", "Venture capital funds and hedge funds", "Treasury securities"], answer: 2, explanation: "Private placements including venture capital and hedge funds are restricted to accredited investors (net worth > $1M excluding primary home, or income > $200K)." },
    { q: "Infrastructure investments are characterized by:", options: ["High volatility and no income", "Stable, often inflation-linked cash flows from essential services", "Short investment horizons", "High correlation with technology stocks"], answer: 1, explanation: "Infrastructure assets (toll roads, airports, utilities) provide stable, long-term cash flows that are often linked to inflation — making them inflation-resistant." }
  ]
},

6: {
  title: "Basic Economic Concepts",
  section: "Section II — Economic Factors & Business Information",
  description: "GDP, business cycles, inflation, interest rates, monetary and fiscal policy, and economic indicators.",
  concepts: [
    {
      title: "GDP and Business Cycles",
      content: `
        <p><strong>GDP</strong> = total market value of all goods and services produced within a country's borders.</p>
        <div class="formula-box">GDP = C + I + G + (X − M)<br>Consumption + Investment + Government + Net Exports</div>
        <p>A <strong>recession</strong> = two consecutive quarters of negative real GDP growth.</p>
        <p><strong>Business cycle phases:</strong> Expansion → Peak → Contraction → Trough → Recovery</p>
        <div class="key-point">Real GDP is adjusted for inflation. Nominal GDP is not. Real GDP is the true measure of economic growth.</div>
      `
    },
    {
      title: "Inflation",
      content: `
        <ul>
          <li><strong>CPI (Consumer Price Index)</strong> — measures price changes paid by consumers; primary inflation measure</li>
          <li><strong>PPI (Producer Price Index)</strong> — measures prices received by producers; leading indicator of CPI</li>
          <li><strong>Demand-pull inflation</strong> — too much money chasing too few goods</li>
          <li><strong>Cost-push inflation</strong> — rising input costs push prices higher</li>
          <li><strong>Stagflation</strong> — high inflation + high unemployment + slow growth</li>
        </ul>
        <div class="formula-box">Real Return = Nominal Return − Inflation Rate</div>
      `
    },
    {
      title: "Monetary Policy (Federal Reserve)",
      content: `
        <p>The <strong>Fed's</strong> dual mandate: maximum employment + stable prices. Key tools:</p>
        <ul>
          <li><strong>Open market operations</strong> — buy bonds = more money supply (expansionary); sell bonds = less money supply (contractionary)</li>
          <li><strong>Discount rate</strong> — rate charged to banks borrowing from the Fed</li>
          <li><strong>Reserve requirement</strong> — minimum % of deposits banks must hold</li>
          <li><strong>Federal funds rate</strong> — rate banks charge each other overnight; set by FOMC</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Open market operations are the Fed's most frequently used tool.</div>
      `
    },
    {
      title: "Fiscal Policy",
      content: `
        <p><strong>Fiscal policy</strong> = government spending and taxation decisions. Set by <strong>Congress and the President</strong> (NOT the Fed).</p>
        <ul>
          <li><strong>Expansionary</strong> — increase spending OR cut taxes → stimulates growth → may increase deficit</li>
          <li><strong>Contractionary</strong> — cut spending OR raise taxes → slows inflation → reduces deficit</li>
          <li><strong>Crowding out</strong> — heavy government borrowing raises rates, squeezing private investment</li>
        </ul>
      `
    },
    {
      title: "Economic Indicators",
      content: `
        <ul>
          <li><strong>Leading indicators</strong> (predict future activity): stock prices, building permits, money supply (M2), consumer confidence, average workweek hours</li>
          <li><strong>Lagging indicators</strong> (confirm past trends): unemployment rate, CPI, prime rate, average duration of unemployment</li>
          <li><strong>Coincident indicators</strong> (move with economy now): GDP, personal income, industrial production, retail sales</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> The stock market is a LEADING indicator — it typically moves 6–9 months before the economy.</div>
      `
    },
    {
      title: "The Yield Curve",
      content: `
        <ul>
          <li><strong>Normal (positive)</strong> — long-term rates > short-term rates; reflects economic growth expectations</li>
          <li><strong>Inverted</strong> — short-term rates > long-term rates; historically predicts recession</li>
          <li><strong>Flat</strong> — similar rates across all maturities; economic uncertainty</li>
        </ul>
        <div class="key-point">An inverted yield curve is one of the most reliable recession predictors historically.</div>
      `
    }
  ],
  flashcards: [
    { term: "GDP", def: "Gross Domestic Product — total value of all goods and services produced within a country's borders in a given period." },
    { term: "Recession", def: "Two consecutive quarters of negative real GDP growth." },
    { term: "CPI", def: "Consumer Price Index — measures the change in prices of a basket of consumer goods and services; primary inflation measure." },
    { term: "Leading Indicator", def: "Economic statistic that predicts future activity (e.g., stock prices, building permits, M2 money supply)." },
    { term: "Lagging Indicator", def: "Economic statistic that confirms past trends (e.g., unemployment rate, CPI, prime rate)." },
    { term: "Open Market Operations", def: "The Fed's buying or selling of Treasury securities to expand or contract the money supply; most frequently used monetary policy tool." },
    { term: "Federal Funds Rate", def: "The overnight rate banks charge each other for reserve loans; set by the FOMC; the Fed's primary interest rate target." },
    { term: "Fiscal Policy", def: "Government use of taxation and spending to influence the economy; controlled by Congress and the President, not the Fed." },
    { term: "Stagflation", def: "High inflation combined with high unemployment and slow economic growth — difficult to address with traditional monetary policy." },
    { term: "Inverted Yield Curve", def: "Short-term interest rates exceed long-term rates; historically one of the most reliable predictors of recession." },
    { term: "Real GDP", def: "GDP adjusted for inflation; the true measure of economic output growth." },
    { term: "Crowding Out", def: "When government borrowing drives up interest rates, reducing the pool of funds available for private-sector investment." }
  ],
  quiz: [
    { q: "Which of the following is a leading economic indicator?", options: ["Unemployment rate", "Prime rate", "Building permits", "CPI"], answer: 2, explanation: "Building permits signal future construction activity — a leading indicator. Unemployment rate, prime rate, and CPI are all lagging indicators." },
    { q: "The Federal Reserve's most frequently used monetary policy tool is:", options: ["Changing the reserve requirement", "Open market operations", "Changing the discount rate", "Issuing new currency"], answer: 1, explanation: "Open market operations (buying/selling Treasuries) is the Fed's most flexible and frequently used tool." },
    { q: "Stagflation is characterized by:", options: ["Rapid growth and low inflation", "High inflation combined with high unemployment and slow growth", "Deflation and low unemployment", "Low inflation and high GDP growth"], answer: 1, explanation: "Stagflation = stagnant growth + high inflation + high unemployment. It's difficult to treat because normal remedies conflict." },
    { q: "Expansionary fiscal policy involves:", options: ["The Fed buying bonds in the open market", "Congress raising taxes and cutting spending", "Congress cutting taxes or increasing spending", "The Fed lowering the discount rate"], answer: 2, explanation: "Fiscal policy is set by Congress/President — not the Fed. Expansionary fiscal policy = tax cuts or spending increases to stimulate the economy." },
    { q: "Real GDP differs from nominal GDP in that real GDP:", options: ["Measures only services, not goods", "Is adjusted for inflation", "Is calculated quarterly instead of annually", "Excludes government spending"], answer: 1, explanation: "Real GDP is adjusted for inflation, making it a true measure of economic growth. Nominal GDP is in current dollars and may overstate growth due to inflation." },
    { q: "An inverted yield curve is historically associated with:", options: ["Rapid economic expansion", "An upcoming recession", "Low inflation", "Rising consumer confidence"], answer: 1, explanation: "When short-term rates exceed long-term rates (inverted curve), it has historically been a reliable predictor of recession within 12–18 months." },
    { q: "When the Fed sells Treasury securities in the open market, it:", options: ["Increases the money supply and lowers rates", "Decreases the money supply and raises rates", "Has no effect on interest rates", "Only affects long-term rates"], answer: 1, explanation: "Selling securities pulls money OUT of the banking system — the money supply decreases and interest rates tend to rise (contractionary policy)." },
    { q: "The GDP formula includes which of the following components?", options: ["Consumption, Investment, Dividends, Net Exports", "Consumption, Investment, Government, Net Exports", "Revenue, Expenses, Government, Net Imports", "Production, Savings, Government, Exports"], answer: 1, explanation: "GDP = C + I + G + (X − M): Consumption + Investment + Government spending + Net Exports (Exports minus Imports)." },
    { q: "The stock market is classified as which type of economic indicator?", options: ["Lagging", "Coincident", "Leading", "Contrarian"], answer: 2, explanation: "The stock market is a leading indicator — it typically anticipates economic activity by 6–9 months." },
    { q: "Cost-push inflation is caused by:", options: ["Consumers spending too much money", "Rising production costs passed on as higher prices", "The government printing too much money", "A decrease in consumer confidence"], answer: 1, explanation: "Cost-push inflation occurs when input costs (labor, raw materials) rise and producers pass those costs to consumers through higher prices." }
  ]
},

7: {
  title: "Financial Reporting",
  section: "Section II — Economic Factors & Business Information",
  description: "Financial statements, key ratios, and how to analyze a company's financial health.",
  concepts: [
    {
      title: "The Balance Sheet",
      content: `
        <p>A snapshot of financial position at a point in time.</p>
        <div class="formula-box">Assets = Liabilities + Shareholders' Equity</div>
        <ul>
          <li><strong>Current assets</strong> — convertible to cash within 1 year (cash, receivables, inventory)</li>
          <li><strong>Long-term assets</strong> — property, plant & equipment (PP&E), intangibles</li>
          <li><strong>Current liabilities</strong> — due within 1 year (accounts payable, short-term debt)</li>
          <li><strong>Long-term liabilities</strong> — bonds payable, deferred taxes</li>
          <li><strong>Shareholders' equity</strong> — common stock + retained earnings</li>
        </ul>
      `
    },
    {
      title: "The Income Statement",
      content: `
        <p>Shows revenues, expenses, and profit over a period of time.</p>
        <div class="formula-box">Gross Profit = Revenue − COGS<br>Operating Income (EBIT) = Gross Profit − Operating Expenses<br>Net Income = EBIT − Interest − Taxes</div>
        <ul>
          <li><strong>EPS (Earnings Per Share)</strong> = Net Income ÷ Shares Outstanding</li>
          <li><strong>EBITDA</strong> = Earnings Before Interest, Taxes, Depreciation & Amortization; proxy for operating cash flow</li>
        </ul>
      `
    },
    {
      title: "The Cash Flow Statement",
      content: `
        <p>Shows actual cash in and out of the business in three sections:</p>
        <ul>
          <li><strong>Operating</strong> — cash from core business (most important)</li>
          <li><strong>Investing</strong> — cash from buying/selling assets</li>
          <li><strong>Financing</strong> — cash from debt/equity issuance, dividends paid</li>
        </ul>
        <div class="key-point">A company can report positive net income but negative operating cash flow due to accrual accounting. Always check operating cash flow.</div>
      `
    },
    {
      title: "Key Financial Ratios",
      content: `
        <p><strong>Liquidity:</strong></p>
        <div class="formula-box">Current Ratio = Current Assets ÷ Current Liabilities<br>Quick Ratio = (Current Assets − Inventory) ÷ Current Liabilities</div>
        <p><strong>Profitability:</strong></p>
        <div class="formula-box">ROE = Net Income ÷ Shareholders' Equity<br>ROA = Net Income ÷ Total Assets<br>Net Profit Margin = Net Income ÷ Revenue</div>
        <p><strong>Leverage:</strong></p>
        <div class="formula-box">Debt-to-Equity = Total Debt ÷ Shareholders' Equity</div>
        <p><strong>Valuation:</strong></p>
        <div class="formula-box">P/E = Market Price ÷ EPS<br>P/B = Market Price ÷ Book Value per Share</div>
      `
    }
  ],
  flashcards: [
    { term: "Balance Sheet", def: "Financial statement showing assets, liabilities, and equity at a specific point in time. Assets = Liabilities + Equity." },
    { term: "Income Statement", def: "Financial statement showing revenues, expenses, and net income over a period of time (quarterly or annually)." },
    { term: "EPS (Earnings Per Share)", def: "Net income divided by shares outstanding. Key per-share profitability measure." },
    { term: "Current Ratio", def: "Current Assets ÷ Current Liabilities. Measures ability to meet short-term obligations. Higher = more liquid." },
    { term: "Quick Ratio", def: "(Current Assets − Inventory) ÷ Current Liabilities. More conservative liquidity measure than current ratio." },
    { term: "Return on Equity (ROE)", def: "Net Income ÷ Shareholders' Equity. Measures how effectively management uses equity to generate profit." },
    { term: "EBITDA", def: "Earnings Before Interest, Taxes, Depreciation, and Amortization. A proxy for operating cash flow." },
    { term: "Working Capital", def: "Current Assets − Current Liabilities. Measures short-term financial health." },
    { term: "Debt-to-Equity Ratio", def: "Total Debt ÷ Shareholders' Equity. Measures financial leverage. Higher ratio = more financial risk." },
    { term: "Cash Flow from Operations", def: "Cash generated by a company's core business activities. Found in the operating section of the cash flow statement." }
  ],
  quiz: [
    { q: "The accounting equation that underlies the balance sheet is:", options: ["Revenue − Expenses = Net Income", "Assets = Liabilities + Shareholders' Equity", "Current Assets − Current Liabilities = Working Capital", "Net Income = EPS × Shares Outstanding"], answer: 1, explanation: "The fundamental balance sheet equation is Assets = Liabilities + Shareholders' Equity. Every balance sheet must balance." },
    { q: "A company has current assets of $600,000 and current liabilities of $200,000. Its current ratio is:", options: ["0.33", "1.5", "3.0", "4.0"], answer: 2, explanation: "Current Ratio = $600,000 ÷ $200,000 = 3.0. This indicates strong liquidity." },
    { q: "The quick ratio excludes inventory because:", options: ["Inventory is not owned by the company", "Inventory is the least liquid current asset", "Inventory has no value in liquidation", "Inventory is listed under long-term assets"], answer: 1, explanation: "Inventory can be difficult and slow to convert to cash, so it's excluded from the quick ratio for a more conservative liquidity measure." },
    { q: "Net income of $4 million with 2 million shares outstanding gives an EPS of:", options: ["$0.50", "$1.00", "$2.00", "$8.00"], answer: 2, explanation: "EPS = Net Income ÷ Shares Outstanding = $4,000,000 ÷ 2,000,000 = $2.00." },
    { q: "Cash flow from financing activities would include:", options: ["Cash from selling a factory", "Cash from selling products to customers", "Cash received from issuing new bonds", "Depreciation expense"], answer: 2, explanation: "Financing activities include issuing debt/equity and paying dividends. Selling assets = investing; selling products = operating; depreciation is non-cash." },
    { q: "A high debt-to-equity ratio indicates:", options: ["Strong liquidity", "High profitability", "Greater financial leverage and risk", "Low operating costs"], answer: 2, explanation: "A high D/E ratio means the company is largely financed by debt — more financial risk and interest obligations." },
    { q: "ROE (Return on Equity) measures:", options: ["Cash generated per dollar of assets", "Net income generated per dollar of equity", "Gross profit margin relative to revenue", "Interest coverage relative to debt"], answer: 1, explanation: "ROE = Net Income ÷ Shareholders' Equity — measures how efficiently management uses shareholders' money to generate profit." },
    { q: "A company shows positive net income but negative cash flow from operations. This is:", options: ["Impossible under accounting rules", "Possible due to accrual accounting — revenue recognized before cash is collected", "A guaranteed sign of fraud", "Normal for mature companies"], answer: 1, explanation: "Accrual accounting recognizes revenue when earned, not when cash is collected. A company can profit on paper while still having cash flow problems." },
    { q: "EBITDA is used as a proxy for:", options: ["Total shareholder return", "Operating cash flow", "Book value", "Net profit margin"], answer: 1, explanation: "EBITDA (Earnings Before Interest, Taxes, Depreciation & Amortization) adds back non-cash items and financing costs, approximating operating cash generation." },
    { q: "Which financial statement shows the company's financial position at a SPECIFIC POINT IN TIME?", options: ["Income statement", "Cash flow statement", "Balance sheet", "Statement of retained earnings"], answer: 2, explanation: "The balance sheet is a snapshot at a single date. The income statement and cash flow statement cover a period of time." }
  ]
},

8: {
  title: "Regulation of Securities and Their Issuers",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "Securities Act of 1933, Securities Exchange Act of 1934, registration requirements, exempt securities, and exempt transactions.",
  concepts: [
    {
      title: "Securities Act of 1933",
      content: `
        <p>Regulates the <strong>primary market</strong> — the initial issuance of securities. Often called the "Truth in Securities" Act.</p>
        <ul>
          <li>Requires registration of new securities offerings with the SEC</li>
          <li>Requires delivery of a <strong>prospectus</strong> to investors before or during a sale</li>
          <li>Goal: <strong>full and fair disclosure</strong> — NOT to guarantee the quality of an investment</li>
          <li>Makes it illegal to sell securities using false or misleading information</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> The SEC does NOT approve or disapprove of securities — it only ensures adequate disclosure. Registration ≠ approval.</div>
      `
    },
    {
      title: "Exempt Securities (from 1933 Act Registration)",
      content: `
        <p>Certain securities are exempt from SEC registration requirements:</p>
        <ul>
          <li>U.S. government and agency securities</li>
          <li>Municipal securities (state and local government)</li>
          <li>Short-term commercial paper (maturity ≤ 270 days)</li>
          <li>Bank securities (regulated by banking authorities)</li>
          <li>Non-profit organization securities</li>
          <li>Insurance company securities (regulated by state insurance regulators)</li>
        </ul>
        <div class="key-point">Exempt from registration does NOT mean exempt from anti-fraud provisions. Anti-fraud rules apply to ALL securities.</div>
      `
    },
    {
      title: "Exempt Transactions (from 1933 Act Registration)",
      content: `
        <p>Certain TRANSACTIONS (not the securities themselves) are exempt from registration:</p>
        <ul>
          <li><strong>Regulation D (Reg D)</strong> — private placements to accredited investors; no public advertising; no registration required</li>
          <li><strong>Regulation A (Reg A+)</strong> — mini-IPO; allows up to $75M offering with simplified registration</li>
          <li><strong>Rule 144</strong> — allows resale of restricted securities after a holding period (6 months for reporting companies)</li>
          <li><strong>Rule 144A</strong> — allows resale of restricted securities to Qualified Institutional Buyers (QIBs) without registration</li>
          <li><strong>Intrastate offerings (Rule 147)</strong> — offering sold only to residents of one state</li>
          <li><strong>Regulation Crowdfunding</strong> — limited offerings to the general public through SEC-registered portals</li>
        </ul>
      `
    },
    {
      title: "Securities Exchange Act of 1934",
      content: `
        <p>Regulates the <strong>secondary market</strong> — trading of existing securities. Created the <strong>SEC (Securities and Exchange Commission)</strong>.</p>
        <ul>
          <li>Requires registration of exchanges, broker-dealers, and transfer agents</li>
          <li>Requires periodic reporting by public companies (10-K, 10-Q, 8-K)</li>
          <li>Prohibits market manipulation and insider trading</li>
          <li>Established margin requirements (Regulation T)</li>
          <li>Governs proxy solicitation and tender offers</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> 1933 Act = primary market / new issues. 1934 Act = secondary market / ongoing trading. This distinction is very commonly tested.</div>
      `
    },
    {
      title: "Insider Trading Rules",
      content: `
        <p><strong>Insider trading</strong> = trading on material, non-public information. Prohibited by the 1934 Act and SEC Rule 10b-5.</p>
        <ul>
          <li><strong>Insider</strong> = officers, directors, employees, and those who receive tips from insiders</li>
          <li><strong>Material information</strong> = information that a reasonable investor would consider important in making an investment decision</li>
          <li><strong>Section 16</strong> — officers, directors, and 10%+ shareholders must report transactions within 2 business days</li>
          <li><strong>Short-swing profits rule</strong> — insiders must return profits from buying and selling within 6 months</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Securities Act of 1933", def: "Federal law governing the PRIMARY market (new securities offerings). Requires registration and prospectus delivery. Goal: full disclosure, not quality approval." },
    { term: "Securities Exchange Act of 1934", def: "Federal law governing the SECONDARY market. Created the SEC. Requires periodic reporting, prohibits manipulation and insider trading." },
    { term: "Prospectus", def: "A disclosure document required to be provided to investors before or during the sale of registered securities." },
    { term: "SEC", def: "Securities and Exchange Commission — federal agency created by the 1934 Act to regulate securities markets and enforce securities laws." },
    { term: "Regulation D", def: "SEC rule allowing private placements to accredited investors without SEC registration. No public advertising allowed." },
    { term: "Exempt Security", def: "A security exempt from SEC registration requirements (e.g., Treasuries, munis, commercial paper < 270 days, bank securities)." },
    { term: "Rule 144", def: "SEC rule allowing holders of restricted securities to sell them publicly after a 6-month holding period, subject to volume limits." },
    { term: "Insider Trading", def: "Trading securities based on material, non-public information. Prohibited under the 1934 Act and SEC Rule 10b-5." },
    { term: "Rule 10b-5", def: "SEC anti-fraud rule prohibiting any deceptive device in connection with the purchase or sale of any security." },
    { term: "Regulation A+", def: "Mini-IPO exemption allowing companies to raise up to $75M with simplified (but not full) registration. Also called Tier 1 and Tier 2 offerings." },
    { term: "Short-Swing Profit Rule", def: "Section 16(b) rule requiring corporate insiders to return profits from buying and selling the same company's stock within any 6-month period." }
  ],
  quiz: [
    { q: "The Securities Act of 1933 primarily regulates:", options: ["Secondary market trading of existing securities", "The initial issuance of new securities in the primary market", "Investment adviser registration", "Broker-dealer operations"], answer: 1, explanation: "The 1933 Act is the 'new issues' law — it requires registration and disclosure for new securities sold to the public in the primary market." },
    { q: "When the SEC registers a security under the 1933 Act, it means:", options: ["The SEC approves the investment as suitable for all investors", "The SEC has reviewed disclosure documents but does not vouch for quality", "The security is guaranteed by the U.S. government", "The security is exempt from anti-fraud provisions"], answer: 1, explanation: "SEC registration means the agency has reviewed disclosure documents for completeness — NOT that it approves or guarantees the investment." },
    { q: "Which of the following is an EXEMPT security under the Securities Act of 1933?", options: ["Common stock of a Fortune 500 company", "Corporate bonds rated AAA", "U.S. Treasury securities", "Shares of a mutual fund"], answer: 2, explanation: "U.S. government securities are exempt from 1933 Act registration. They're already regulated and backed by the full faith and credit of the U.S. government." },
    { q: "A private placement under Regulation D is exempt from registration because:", options: ["It is sold only to accredited investors without public advertising", "It is backed by government guarantees", "It is sold only in one state", "The securities mature in less than 270 days"], answer: 0, explanation: "Reg D private placements are exempt because they're limited to accredited investors with no public solicitation — not sold to the general public." },
    { q: "Anti-fraud provisions under securities law apply to:", options: ["Only registered securities", "Only securities sold in the primary market", "All securities, including exempt securities", "Only equity securities"], answer: 2, explanation: "Anti-fraud rules (like Rule 10b-5) apply to ALL securities transactions — being exempt from registration does NOT exempt from anti-fraud provisions." },
    { q: "The Securities Exchange Act of 1934 created:", options: ["The Federal Reserve", "The FDIC", "The SEC (Securities and Exchange Commission)", "FINRA"], answer: 2, explanation: "The 1934 Act created the SEC as the primary federal regulator of securities markets." },
    { q: "Insider trading is prohibited under:", options: ["The Investment Advisers Act of 1940", "The Securities Exchange Act of 1934 and SEC Rule 10b-5", "The Securities Act of 1933 only", "ERISA"], answer: 1, explanation: "Insider trading prohibitions stem from the 1934 Act and specifically Rule 10b-5, which prohibits deceptive practices in connection with buying or selling securities." },
    { q: "Under the short-swing profit rule (Section 16b), corporate insiders must return profits from buying and selling the same stock within:", options: ["30 days", "3 months", "6 months", "1 year"], answer: 2, explanation: "Section 16(b) requires officers, directors, and 10%+ shareholders to disgorge any profits from matching buy and sell transactions within any 6-month period." },
    { q: "Rule 144 allows holders of restricted securities to sell publicly after a holding period of:", options: ["30 days", "90 days", "6 months", "1 year"], answer: 2, explanation: "Rule 144 allows resale of restricted securities after a 6-month holding period for reporting companies (1 year for non-reporting companies)." },
    { q: "A company files a 10-K with the SEC. This is required by:", options: ["The Securities Act of 1933", "The Securities Exchange Act of 1934", "The Investment Company Act of 1940", "The Investment Advisers Act of 1940"], answer: 1, explanation: "The 1934 Act requires publicly traded companies to file periodic reports including the annual 10-K, quarterly 10-Q, and current 8-K." }
  ]
},

9: {
  title: "Regulation of Investment Advisers",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "Investment Advisers Act of 1940, who must register, federal vs. state registration, AUM thresholds, and exemptions.",
  concepts: [
    {
      title: "Investment Advisers Act of 1940",
      content: `
        <p>The primary federal law governing investment advisers. Defines an <strong>investment adviser</strong> as any person who:</p>
        <ol>
          <li>Provides advice or analysis about securities</li>
          <li>As part of a regular business</li>
          <li>For compensation (any form)</li>
        </ol>
        <p>All three elements must be present (the "three-part test"). If all three apply → must register as an IA unless an exemption applies.</p>
        <div class="exam-tip"><strong>Exam Tip:</strong> "Compensation" includes any economic benefit — direct fees, commissions, or even referrals that result in economic benefit.</div>
      `
    },
    {
      title: "Federal vs. State Registration (AUM Thresholds)",
      content: `
        <p><strong>Federal registration (SEC)</strong>:</p>
        <ul>
          <li>AUM ≥ <strong>$110 million</strong> — must register with SEC (federal covered adviser)</li>
          <li>AUM between $100M–$110M — may register with SEC</li>
          <li>Advisers to registered investment companies (mutual funds) — must register with SEC regardless of AUM</li>
          <li>Multi-state advisers (would have to register in 15+ states) — can register with SEC</li>
        </ul>
        <p><strong>State registration</strong>:</p>
        <ul>
          <li>AUM < $100 million — generally must register with each state where they have clients</li>
          <li>Some states have de minimis exemptions (e.g., fewer than 5 or 6 clients in a state)</li>
        </ul>
        <div class="key-point">$100M = must use state. $110M+ = must use SEC. Between $100M-$110M = may choose.</div>
      `
    },
    {
      title: "Exclusions from the IA Definition",
      content: `
        <p>These persons are EXCLUDED from the definition of investment adviser:</p>
        <ul>
          <li><strong>Banks</strong> and bank holding companies</li>
          <li><strong>Lawyers, accountants, engineers, teachers</strong> — if investment advice is incidental to their practice</li>
          <li><strong>Broker-dealers</strong> — if advice is solely incidental to their BD business AND they receive no special compensation for advice</li>
          <li><strong>Publishers</strong> — of bona fide publications of general and regular circulation</li>
          <li><strong>Persons advising only on U.S. government securities</strong></li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> These are EXCLUSIONS (don't meet the definition), not exemptions (meet definition but exempt from registration).</div>
      `
    },
    {
      title: "Exemptions from Registration",
      content: `
        <p>These persons meet the IA definition but are EXEMPT from registration:</p>
        <ul>
          <li>Advisers with no place of business in the state and fewer than <strong>6 clients</strong> in the state in the past 12 months (de minimis)</li>
          <li>Advisers whose only clients are other investment advisers</li>
          <li>Advisers to venture capital funds</li>
          <li>Advisers to private funds with AUM < $150M</li>
        </ul>
      `
    },
    {
      title: "Advisory Contracts and Fees",
      content: `
        <p>Investment advisory contracts must be in writing and must include:</p>
        <ul>
          <li>Services to be provided</li>
          <li>Term of the contract</li>
          <li>Advisory fee or method for calculating it</li>
          <li>Formula for computing performance fees (if applicable)</li>
        </ul>
        <p><strong>Performance-based fees</strong>: Only permitted for <strong>qualified clients</strong> (net worth > $2.2M or AUM with adviser > $1.1M). All other clients must pay flat or asset-based fees.</p>
        <p><strong>Assignment</strong>: Advisory contracts cannot be assigned without client consent.</p>
        <div class="key-point">IAs cannot charge clients excessive or unreasonable fees. Solicitor arrangements require disclosure and written agreements.</div>
      `
    },
    {
      title: "Form ADV",
      content: `
        <p><strong>Form ADV</strong> is the primary registration and disclosure document for investment advisers.</p>
        <ul>
          <li><strong>Part 1</strong> — organizational and ownership information filed with the SEC/state</li>
          <li><strong>Part 2A (Brochure)</strong> — narrative disclosure document describing services, fees, conflicts, and disciplinary history; must be delivered to clients</li>
          <li><strong>Part 2B (Brochure Supplement)</strong> — information about specific supervised persons (IARs) who advise clients</li>
          <li>Must be updated annually within <strong>90 days</strong> of fiscal year end</li>
          <li>Material changes must be promptly reported (within 30 days)</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Investment Advisers Act of 1940", def: "Federal law governing investment advisers. Defines IA as anyone providing securities advice as a regular business for compensation." },
    { term: "Three-Part Test (IA Definition)", def: "To be an IA: (1) provides advice about securities, (2) as a regular business, (3) for compensation. All three must apply." },
    { term: "Federal Covered Adviser", def: "An investment adviser registered with the SEC (AUM ≥ $110M) rather than at the state level." },
    { term: "AUM Thresholds", def: "Under $100M → state registration. $100M–$110M → may use either. $110M+ → must register with SEC." },
    { term: "Form ADV", def: "The investment adviser's primary registration and disclosure document. Part 2A (brochure) must be delivered to clients." },
    { term: "Form ADV Part 2A", def: "The 'brochure' — a narrative document describing the IA's services, fees, investment strategies, conflicts of interest, and disciplinary history." },
    { term: "Performance-Based Fee", def: "A fee tied to investment performance. Only allowed for 'qualified clients' (net worth > $2.2M or AUM with adviser > $1.1M)." },
    { term: "Qualified Client", def: "An investor eligible for performance-based fee arrangements: net worth > $2.2M or > $1.1M managed by the adviser." },
    { term: "Assignment (Advisory Contract)", def: "Transfer of an advisory contract to a new party. Cannot occur without client consent." },
    { term: "De Minimis Exemption", def: "An IA with no place of business in a state and fewer than 6 clients there in 12 months is exempt from state registration." },
    { term: "Brochure Rule", def: "Requires advisers to deliver Form ADV Part 2A to clients before or at the time of signing an advisory agreement." }
  ],
  quiz: [
    { q: "Under the three-part test, a person is an investment adviser if they:", options: ["Occasionally give stock tips to friends for free", "Provide securities advice as a regular business for compensation", "Work for a broker-dealer giving advice incidentally", "Publish a general financial newsletter"], answer: 1, explanation: "All three elements must be present: (1) advising on securities, (2) as a regular business, (3) for compensation." },
    { q: "An investment adviser with $120 million AUM must register:", options: ["With each state where they have clients", "Only with FINRA", "With the SEC as a federal covered adviser", "With the Federal Reserve"], answer: 2, explanation: "Advisers with AUM ≥ $110M must register with the SEC rather than state securities regulators." },
    { q: "A lawyer who occasionally gives investment advice as part of legal services is:", options: ["Required to register as an IA", "Excluded from the IA definition if advice is incidental to legal practice", "Required to register with FINRA", "Exempt from registration but must still file Form ADV"], answer: 1, explanation: "Lawyers, accountants, engineers, and teachers are excluded from the IA definition when investment advice is incidental to their professional practice." },
    { q: "Form ADV Part 2A is best described as:", options: ["A form filed secretly with the SEC", "A narrative disclosure brochure describing services, fees, and conflicts that must be given to clients", "A background check form for IARs", "The annual financial audit for investment advisers"], answer: 1, explanation: "ADV Part 2A is the client brochure — a plain-English narrative describing services, fees, risks, strategies, and conflicts of interest." },
    { q: "Performance-based fees may only be charged to:", options: ["All advisory clients", "Qualified clients with net worth > $2.2M or $1.1M+ AUM with the adviser", "Institutional investors only", "Clients who have signed a waiver"], answer: 1, explanation: "Performance fees are only permitted for 'qualified clients' — those with significant assets — to protect retail investors from potentially excessive incentive-based fees." },
    { q: "An advisory contract cannot be assigned to another adviser without:", options: ["SEC approval", "FINRA approval", "Client consent", "State administrator approval"], answer: 2, explanation: "Advisory contracts are personal — they cannot be assigned to another party (including through a sale of the advisory firm) without client consent." },
    { q: "The de minimis exemption from state registration applies to advisers who:", options: ["Have AUM over $110M", "Have no physical office in the state and fewer than 6 clients there in 12 months", "Only advise hedge funds", "Have been in business less than 1 year"], answer: 1, explanation: "The de minimis exemption allows advisers with no place of business in a state and fewer than 6 clients there to avoid state registration in that state." },
    { q: "Form ADV must be updated annually within how many days of fiscal year end?", options: ["30 days", "60 days", "90 days", "120 days"], answer: 2, explanation: "Investment advisers must file an annual update to Form ADV within 90 days of their fiscal year end." },
    { q: "A broker-dealer is excluded from the investment adviser definition when:", options: ["They charge a separate fee for investment advice", "Investment advice is solely incidental to their BD business and they receive no special compensation for it", "They have fewer than 100 clients", "They are registered in only one state"], answer: 1, explanation: "The BD exclusion only applies when advice is incidental to the BD business AND no special/separate compensation is charged for the advice." },
    { q: "Which entity is always required to register with the SEC regardless of AUM?", options: ["Advisers in states with no securities law", "Advisers with fewer than 5 clients", "Advisers to registered investment companies (mutual funds)", "Advisers who only use index strategies"], answer: 2, explanation: "Advisers to registered investment companies (mutual funds) must register with the SEC regardless of their AUM, due to the public nature of those funds." }
  ]
},

10: {
  title: "Regulation of Investment Adviser Representatives",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "Who is an IAR, registration requirements, qualifications, and supervision.",
  concepts: [
    {
      title: "Who is an Investment Adviser Representative (IAR)?",
      content: `
        <p>An <strong>IAR</strong> is an individual associated with a registered investment adviser who:</p>
        <ul>
          <li>Makes recommendations or gives investment advice to clients</li>
          <li>Manages client accounts or portfolios</li>
          <li>Solicits, offers, or negotiates advisory services</li>
          <li>Supervises other IARs</li>
        </ul>
        <p>Clerical, ministerial, and administrative employees who do NOT give advice are NOT considered IARs.</p>
        <div class="exam-tip"><strong>Exam Tip:</strong> IARs register with the STATE, not the SEC — even if their employer (the IA) is SEC-registered. This is a key distinction.</div>
      `
    },
    {
      title: "IAR Registration Requirements",
      content: `
        <ul>
          <li>IARs must register in each state where they have a <strong>place of business</strong></li>
          <li>Registration is through <strong>IARD (Investment Adviser Registration Depository)</strong></li>
          <li>Must pass qualifying examinations: Series 65 OR Series 66 (if already holding Series 7)</li>
          <li>Some states accept other designations (CFP, CFA, CPA, ChFC, PFS) in lieu of exam</li>
          <li>No federal registration for IARs — always state-registered</li>
        </ul>
        <div class="key-point">De minimis: IARs with no place of business in a state and fewer than 6 clients there are exempt from registration in that state.</div>
      `
    },
    {
      title: "IAR vs. Agent (Registered Representative)",
      content: `
        <table style="width:100%; border-collapse:collapse; font-size:13px;">
          <tr style="background:var(--surface2)">
            <th style="padding:8px;text-align:left;border:1px solid var(--border)">IAR</th>
            <th style="padding:8px;text-align:left;border:1px solid var(--border)">Agent/Registered Rep</th>
          </tr>
          <tr>
            <td style="padding:8px;border:1px solid var(--border)">Works for an Investment Adviser</td>
            <td style="padding:8px;border:1px solid var(--border)">Works for a Broker-Dealer</td>
          </tr>
          <tr>
            <td style="padding:8px;border:1px solid var(--border)">Fiduciary duty to clients</td>
            <td style="padding:8px;border:1px solid var(--border)">Suitability standard (Reg BI)</td>
          </tr>
          <tr>
            <td style="padding:8px;border:1px solid var(--border)">Typically fee-based</td>
            <td style="padding:8px;border:1px solid var(--border)">Typically commission-based</td>
          </tr>
          <tr>
            <td style="padding:8px;border:1px solid var(--border)">Series 65 or 66 required</td>
            <td style="padding:8px;border:1px solid var(--border)">Series 7 required</td>
          </tr>
        </table>
      `
    },
    {
      title: "Supervision and Compliance",
      content: `
        <ul>
          <li>Investment advisers are responsible for supervising their IARs</li>
          <li>Must have written supervisory procedures</li>
          <li>Must designate a <strong>Chief Compliance Officer (CCO)</strong></li>
          <li>IARs must act within the scope of authority granted by their employing IA</li>
          <li>IARs cannot operate as an independent business — they must act through their registered IA firm</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "IAR (Investment Adviser Representative)", def: "An individual associated with an investment adviser who gives advice, manages accounts, or solicits clients. Registers with the STATE." },
    { term: "IARD", def: "Investment Adviser Registration Depository — the electronic system through which IAs and IARs file registration documents." },
    { term: "Series 65", def: "The Uniform Investment Adviser Law Examination — required for individuals to become IARs. Covers investment analysis, laws, and regulations." },
    { term: "Series 66", def: "Combines IAR qualification with Series 7 to allow individuals to act as both an agent and IAR. Requires also passing Series 7." },
    { term: "Fiduciary Duty (IAR)", def: "An IAR's legal obligation to act in the client's best interest at all times — placing client interests above their own." },
    { term: "Chief Compliance Officer (CCO)", def: "The individual designated by the investment adviser to administer the firm's compliance program." },
    { term: "De Minimis (IAR)", def: "An IAR with no place of business in a state and fewer than 6 clients there is exempt from registration in that state." }
  ],
  quiz: [
    { q: "An IAR of an SEC-registered investment adviser must register:", options: ["With the SEC directly", "With FINRA", "With the state(s) where they have a place of business", "Only with their employer firm"], answer: 2, explanation: "IARs always register at the STATE level, even if the IA firm is registered with the SEC. This is a critical distinction." },
    { q: "Which of the following individuals associated with an IA is NOT considered an IAR?", options: ["A portfolio manager who manages client accounts", "A receptionist who schedules client appointments", "A financial planner who recommends securities", "A sales assistant who solicits new advisory clients"], answer: 1, explanation: "Clerical and administrative employees who do not give advice, manage accounts, or solicit clients are not IARs." },
    { q: "To register as an IAR, an individual must typically pass:", options: ["The Series 7 exam", "The Series 65 or Series 66 exam", "The Series 63 exam only", "The CFA exam"], answer: 1, explanation: "The Series 65 is the primary IAR qualifying exam. The Series 66 can substitute if the candidate also holds a Series 7." },
    { q: "The primary duty an IAR owes clients is:", options: ["Generating maximum commissions", "A fiduciary duty to act in the client's best interest", "A suitability standard like broker-dealers", "Generating maximum returns at any cost"], answer: 1, explanation: "IARs, as agents of investment advisers, are fiduciaries — they must always put client interests first and avoid conflicts of interest." },
    { q: "Which examination allows an individual to function as BOTH an IAR and a registered representative (agent)?", options: ["Series 65 only", "Series 7 only", "Series 66 (combined with Series 7)", "Series 63 only"], answer: 2, explanation: "Series 66 + Series 7 together qualify an individual as both an IAR (investment advice) and a registered representative (securities sales)." },
    { q: "An investment adviser is responsible for:", options: ["Directly registering all their IARs with the SEC", "Supervising their IARs and maintaining written supervisory procedures", "Filing IARs' personal tax returns", "Guaranteeing client investment returns"], answer: 1, explanation: "The IA firm must supervise its IARs, maintain written supervisory procedures, and designate a Chief Compliance Officer." }
  ]
},

11: {
  title: "Regulation of Broker-Dealers and Their Agents",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "Broker-dealer registration, agent requirements, FINRA, Regulation Best Interest, and suitability standards.",
  concepts: [
    {
      title: "Broker-Dealers",
      content: `
        <p>A <strong>broker-dealer (BD)</strong> is a person or firm engaged in the business of buying and selling securities.</p>
        <ul>
          <li><strong>Broker</strong> — acts as agent, executing trades for clients; earns a <strong>commission</strong></li>
          <li><strong>Dealer</strong> — acts as principal, buying/selling for its own account; earns a <strong>markup/markdown</strong></li>
          <li>BDs must register with the <strong>SEC</strong> under the 1934 Act</li>
          <li>Must also be members of <strong>FINRA</strong> (Financial Industry Regulatory Authority) if they deal in non-exempt securities</li>
          <li>Must register in each state where they conduct business</li>
        </ul>
      `
    },
    {
      title: "Agents (Registered Representatives)",
      content: `
        <ul>
          <li>An <strong>agent</strong> is a natural person (individual) who represents a BD in effecting securities transactions</li>
          <li>Agents must register in each state where they conduct business</li>
          <li>Registration required: pass Series 7 (general securities) and Series 63 (Uniform Securities Agent State Law Exam) or Series 66</li>
          <li>An individual employed by an issuer who sells the issuer's OWN securities may also be considered an agent</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Officers, directors, or employees of a BD who do NOT engage in securities activities (clerical/administrative) are NOT considered agents.</div>
      `
    },
    {
      title: "FINRA",
      content: `
        <p><strong>FINRA (Financial Industry Regulatory Authority)</strong> is a self-regulatory organization (SRO) that oversees broker-dealers and their agents.</p>
        <ul>
          <li>Not a government agency — a private, non-profit SRO authorized by Congress</li>
          <li>Writes and enforces rules governing BD conduct</li>
          <li>Operates <strong>BrokerCheck</strong> — public database for checking BD/agent backgrounds</li>
          <li>Administers licensing exams (Series 7, 63, 65, 66, etc.)</li>
          <li>Oversees arbitration for investor disputes</li>
        </ul>
      `
    },
    {
      title: "Regulation Best Interest (Reg BI)",
      content: `
        <p><strong>Reg BI</strong> (adopted 2019) requires broker-dealers to act in the <strong>best interest</strong> of retail customers when making a recommendation.</p>
        <ul>
          <li>Raises the standard above mere suitability but is NOT the same as fiduciary duty</li>
          <li>Applies at the time of the recommendation</li>
          <li>Four component obligations: Disclosure, Care, Conflict of Interest, Compliance</li>
          <li><strong>Form CRS (Client Relationship Summary)</strong> — must be delivered to retail clients; summarizes services, fees, and conflicts</li>
        </ul>
        <div class="key-point">IAs = fiduciary standard (always). BDs = Reg BI best interest standard (at time of recommendation). IAs have a higher ongoing standard.</div>
      `
    }
  ],
  flashcards: [
    { term: "Broker-Dealer (BD)", def: "A firm or person in the business of buying and selling securities. Acts as broker (agent, earns commission) or dealer (principal, earns markup)." },
    { term: "Agent (Registered Representative)", def: "An individual representing a broker-dealer in securities transactions. Must pass Series 7 and Series 63 (or 66)." },
    { term: "FINRA", def: "Financial Industry Regulatory Authority — the SRO that regulates broker-dealers and their agents. Not a government agency." },
    { term: "Regulation Best Interest (Reg BI)", def: "SEC rule requiring BDs to act in retail customers' best interest when making recommendations. Higher than suitability, but not equal to fiduciary duty." },
    { term: "Form CRS", def: "Client Relationship Summary — a brief document BDs and IAs must provide retail clients summarizing services, fees, conflicts, and standards of conduct." },
    { term: "Markup/Markdown", def: "The dealer's profit on a principal transaction. Markup = added to purchase price when selling to client. Markdown = deducted when buying from client." },
    { term: "BrokerCheck", def: "FINRA's free online tool allowing investors to research the background and registration of BDs and their agents." },
    { term: "Series 63", def: "Uniform Securities Agent State Law Exam — required for agents to transact securities in most states." }
  ],
  quiz: [
    { q: "A broker-dealer acting as a DEALER in a transaction is acting as:", options: ["An agent earning a commission", "A principal buying or selling for its own account and earning a markup", "A fiduciary on behalf of the client", "A custodian of client assets"], answer: 1, explanation: "When acting as dealer (principal), the BD buys/sells from/to its own inventory and profits through a markup or markdown — not a commission." },
    { q: "FINRA is best described as:", options: ["A federal government agency under the SEC", "A self-regulatory organization (SRO) that oversees broker-dealers", "The state securities regulator", "The enforcement arm of the Federal Reserve"], answer: 1, explanation: "FINRA is a private, non-profit SRO — not a government agency. It operates under SEC oversight and regulates broker-dealer conduct." },
    { q: "Regulation Best Interest (Reg BI) applies to broker-dealers when:", options: ["Executing trades at a client's specific direction", "Making a recommendation to a retail customer", "Accepting unsolicited orders", "Managing a discretionary account"], answer: 1, explanation: "Reg BI requires BDs to act in clients' best interest specifically when making a recommendation — it does not apply to all transactions." },
    { q: "The standard of care for investment advisers DIFFERS from broker-dealers in that IAs:", options: ["Have a lower standard — only suitability is required", "Have a fiduciary duty — an ongoing obligation to act in the client's best interest at all times", "Are not regulated at the federal level", "Only owe a duty at the time of a recommendation"], answer: 1, explanation: "IAs are held to a fiduciary standard — an ongoing duty. BDs under Reg BI must act in clients' best interest at the time of a recommendation, which is a lower bar." },
    { q: "An agent must register in:", options: ["Only the state where their BD firm is headquartered", "Each state where they conduct business with clients", "Only with FINRA — no state registration needed", "The SEC directly"], answer: 1, explanation: "Agents must be registered in each state where they have clients or conduct business." },
    { q: "Form CRS must be provided to:", options: ["Only institutional investors", "Retail investors — before or at the time of establishing a relationship", "The SEC on a quarterly basis", "Only clients with assets over $1 million"], answer: 1, explanation: "Form CRS (Client Relationship Summary) must be delivered to retail customers before or at the time of establishing an investment advisory or brokerage relationship." }
  ]
},

12: {
  title: "Remedies and Administrative Provisions",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "State and federal enforcement powers, sanctions, registration denial/revocation, and investor remedies.",
  concepts: [
    {
      title: "Administrative Actions by State Administrators",
      content: `
        <p>State securities administrators (regulators) have broad powers to protect investors:</p>
        <ul>
          <li><strong>Denial</strong> — refuse to grant registration</li>
          <li><strong>Suspension</strong> — temporarily halt registration (pending investigation or hearing)</li>
          <li><strong>Revocation</strong> — permanently cancel registration</li>
          <li><strong>Cancellation</strong> — when registrant is no longer in existence or cannot be located</li>
          <li><strong>Withdrawal</strong> — initiated by the registrant; becomes effective after 30 days unless there's a pending action</li>
        </ul>
        <div class="key-point">The administrator can act SUMMARILY (immediately, without a hearing) if they believe it's in the public interest — but a hearing must be offered promptly thereafter.</div>
      `
    },
    {
      title: "Grounds for Administrative Action",
      content: `
        <p>Grounds to deny, suspend, or revoke registration include:</p>
        <ul>
          <li>Filing false or misleading information</li>
          <li>Being convicted of any securities-related crime or felony within the past <strong>10 years</strong></li>
          <li>Being enjoined by a court from securities activities</li>
          <li>Being subject to an administrative order by another securities regulator</li>
          <li>Unethical or dishonest practices in the securities business</li>
          <li>Insolvency</li>
          <li>Lack of qualification (exam failure, inadequate training)</li>
        </ul>
      `
    },
    {
      title: "Criminal Penalties",
      content: `
        <p>Violations of state securities laws (Uniform Securities Act) can result in criminal penalties:</p>
        <ul>
          <li>Fines up to <strong>$5,000</strong> per violation (state level; varies)</li>
          <li>Imprisonment up to <strong>3 years</strong> per violation</li>
          <li>Criminal prosecution requires willful violation</li>
          <li>No criminal prosecution for violations discovered after <strong>5 years</strong> (statute of limitations for criminal)</li>
        </ul>
      `
    },
    {
      title: "Civil Liabilities and Investor Remedies",
      content: `
        <p>Investors who are defrauded have civil remedies:</p>
        <ul>
          <li>Right to rescind (cancel) a transaction and receive a refund plus interest</li>
          <li>Sue for actual damages plus interest (at the legal rate from date of transaction)</li>
          <li><strong>Statute of limitations</strong> — civil claims must be brought within <strong>3 years</strong> of the violation OR <strong>2 years</strong> after discovery, whichever comes first</li>
          <li>Attorney's fees and court costs may be recoverable</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> The statute of limitations is one of the most tested topics. Civil: earlier of 3 years from violation or 2 years from discovery. Criminal: 5 years from violation.</div>
      `
    },
    {
      title: "SEC Enforcement Powers",
      content: `
        <ul>
          <li><strong>SEC injunctions</strong> — court order to stop violative conduct</li>
          <li><strong>Disgorgement</strong> — return of illegally obtained profits</li>
          <li><strong>Civil monetary penalties</strong> — up to $1M+ per violation for institutions</li>
          <li><strong>Bar from industry</strong> — permanent or temporary bar from securities industry</li>
          <li><strong>Cease-and-desist orders</strong></li>
          <li>Refer cases to DOJ for criminal prosecution</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Revocation", def: "Permanent cancellation of a registration by the state administrator, based on grounds such as fraud or criminal conviction." },
    { term: "Suspension", def: "Temporary halt to a registration; used when the administrator has reason to act but a full investigation is pending." },
    { term: "Cancellation", def: "Administrative termination of a registration when the registrant no longer exists, cannot be located, or is legally incompetent." },
    { term: "Withdrawal", def: "Registrant-initiated removal of registration; effective after 30 days unless a proceeding is pending." },
    { term: "Summary Action", def: "Immediate administrative action (e.g., stop order) taken without prior notice or hearing when urgently needed in public interest. Hearing must be offered promptly." },
    { term: "Civil Statute of Limitations (USA)", def: "Civil securities claims must be brought within the earlier of 3 years from the violation or 2 years from discovery of the violation." },
    { term: "Criminal Statute of Limitations (USA)", def: "Criminal prosecution under state securities law must begin within 5 years of the violation." },
    { term: "Rescission", def: "The right of a defrauded investor to cancel a transaction and receive back the purchase price plus interest." },
    { term: "Disgorgement", def: "An SEC enforcement remedy requiring wrongdoers to return illegally obtained profits." },
    { term: "Injunction", def: "A court order requiring a person to stop (or refrain from) specific conduct, such as securities fraud." }
  ],
  quiz: [
    { q: "A state administrator cancels a registration because the registrant cannot be located. This is called:", options: ["Revocation", "Suspension", "Withdrawal", "Cancellation"], answer: 3, explanation: "Cancellation is used when the registrant is no longer in existence, cannot be located, or is adjudged legally incompetent. It's not punitive — just administrative cleanup." },
    { q: "Under the Uniform Securities Act, criminal penalties for willful violations include:", options: ["Fines up to $1,000 and 1 year imprisonment", "Fines up to $5,000 and up to 3 years imprisonment", "Fines up to $50,000 and up to 10 years imprisonment", "No imprisonment — only fines"], answer: 1, explanation: "State securities law criminal penalties: up to $5,000 per violation and/or up to 3 years imprisonment. Violations must be willful." },
    { q: "A defrauded investor must bring a civil action within:", options: ["1 year of discovery or 3 years from violation, whichever is later", "2 years from discovery or 3 years from violation, whichever comes FIRST", "5 years of the violation", "1 year of the violation"], answer: 1, explanation: "Civil statute of limitations: the EARLIER of 3 years from the violation or 2 years from discovery. If discovered late, the 3-year absolute limit still applies." },
    { q: "A state administrator issues a stop order immediately without a hearing. This is called a:", options: ["Revocation", "Summary action", "Withdrawal", "Cancellation"], answer: 1, explanation: "Summary actions allow administrators to act immediately in emergencies. A hearing must be offered promptly afterward." },
    { q: "An investor who was sold a security fraudulently may seek:", options: ["Only punitive damages", "Rescission — return of purchase price plus interest", "Only criminal prosecution of the seller", "Compensation from SIPC"], answer: 1, explanation: "A defrauded investor may rescind the transaction and recover the purchase price plus interest at the legal rate from the date of purchase." },
    { q: "A registrant who wishes to terminate their own registration files a:", options: ["Revocation", "Cancellation", "Suspension", "Withdrawal"], answer: 3, explanation: "Withdrawal is registrant-initiated and takes effect after 30 days unless there is a pending administrative or legal proceeding." },
    { q: "The criminal statute of limitations under the Uniform Securities Act is:", options: ["1 year", "2 years", "3 years", "5 years"], answer: 3, explanation: "Criminal prosecution under state securities law must begin within 5 years of the violation — longer than the civil statute of limitations." },
    { q: "Disgorgement is an SEC enforcement remedy requiring:", options: ["Payment of a fine to the government", "Return of illegally obtained profits", "Permanent bar from the industry", "Public disclosure of violations"], answer: 1, explanation: "Disgorgement requires violators to give back profits gained through illegal conduct — it is separate from any additional fines or penalties." }
  ]
}

}; // UNITS — continued in content2.js
