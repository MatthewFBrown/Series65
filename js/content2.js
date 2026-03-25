// Units 13–24

Object.assign(UNITS, {

13: {
  title: "Communications with Customers and Prospects",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "Advertising rules, social media, correspondence, recordkeeping requirements, and disclosure obligations.",
  concepts: [
    {
      title: "Types of Communications",
      content: `
        <p>FINRA classifies broker-dealer communications into three categories:</p>
        <ul>
          <li><strong>Retail communication</strong> — any written communication distributed to more than 25 retail investors in 30 days; must be pre-approved by a principal; includes advertisements, websites, social media</li>
          <li><strong>Correspondence</strong> — written communication to 25 or fewer retail investors; subject to spot-check review; no pre-approval required</li>
          <li><strong>Institutional communication</strong> — written communication to institutional investors only (banks, insurance cos, registered IAs, etc.); no pre-approval but must be supervised</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> "Retail communication" replaced the old term "advertisement" under FINRA rules. The 25-person threshold is key.</div>
      `
    },
    {
      title: "Standards for All Communications",
      content: `
        <p>All communications must be:</p>
        <ul>
          <li><strong>Fair and balanced</strong> — not misleading or one-sided</li>
          <li><strong>Not misleading</strong> — no false statements, omissions of material facts, or exaggerated claims</li>
          <li><strong>Based on sound principles</strong> — reasonable basis for any claims made</li>
          <li>Past performance must include appropriate disclosures ("past performance is not indicative of future results")</li>
          <li>Testimonials must disclose if compensated and must be representative</li>
          <li>Cannot guarantee returns or promise specific results</li>
        </ul>
      `
    },
    {
      title: "Investment Adviser Advertising (SEC Rule 206(4)-1)",
      content: `
        <p>SEC rules govern IA advertising. Key prohibitions include:</p>
        <ul>
          <li>Cannot use testimonials about the adviser (with limited exceptions under updated marketing rule)</li>
          <li>Cannot use past specific recommendations unless showing ALL recommendations over prior period</li>
          <li>Cannot represent that any graph or chart proves anything</li>
          <li>Cannot make untrue statements of material fact</li>
          <li>The <strong>Marketing Rule (2021)</strong> updated these restrictions to allow testimonials/endorsements with proper disclosures and conditions</li>
        </ul>
      `
    },
    {
      title: "Recordkeeping Requirements",
      content: `
        <p>Investment advisers must maintain records for specified periods:</p>
        <ul>
          <li><strong>5 years</strong> — most records including correspondence, trade confirmations, financial statements, Form ADV, client contracts</li>
          <li><strong>First 2 years</strong> — records must be kept in an accessible place (not archived)</li>
          <li>Electronic records acceptable if readily accessible and reproducible</li>
          <li>Broker-dealers generally keep records for <strong>3–6 years</strong> depending on the type</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> IA records = 5 years. First 2 years must be easily accessible. This is commonly tested.</div>
      `
    }
  ],
  flashcards: [
    { term: "Retail Communication", def: "Any written communication distributed to more than 25 retail investors within 30 days. Must be pre-approved by a principal before use." },
    { term: "Correspondence", def: "Written communication to 25 or fewer retail investors. No pre-approval required, but subject to supervisory review." },
    { term: "Institutional Communication", def: "Written communication directed exclusively to institutional investors. No pre-approval required but must be supervised." },
    { term: "IA Recordkeeping Period", def: "Investment advisers must keep most records for 5 years, with the first 2 years in an easily accessible location." },
    { term: "Marketing Rule (2021)", def: "Updated SEC rule governing IA advertising. Allows testimonials and endorsements with proper disclosures, replacing the older blanket prohibition." },
    { term: "Anti-Fraud Communication Standard", def: "All investment communications must be fair, balanced, and not misleading. Cannot guarantee returns or omit material facts." }
  ],
  quiz: [
    { q: "A written communication sent to 30 retail investors is classified as:", options: ["Correspondence", "Institutional communication", "Retail communication requiring principal pre-approval", "An exempt communication"], answer: 2, explanation: "Communications to more than 25 retail investors = retail communication, which requires principal pre-approval before distribution." },
    { q: "Which of the following is PROHIBITED in investment adviser advertising?", options: ["Describing the adviser's investment strategy", "Listing fees charged to clients", "Guaranteeing specific investment returns", "Disclosing the adviser's disciplinary history"], answer: 2, explanation: "Guaranteeing returns is strictly prohibited in all securities communications — it is considered misleading and creates unrealistic expectations." },
    { q: "Investment adviser records must generally be maintained for:", options: ["2 years", "3 years", "5 years", "7 years"], answer: 2, explanation: "IAs must keep most records for 5 years, with the first 2 years in an easily accessible (not archived) location." },
    { q: "A principal pre-approval is required for which type of communication before it is used?", options: ["Correspondence to 10 existing clients", "Institutional communications to banks", "Retail communications distributed to more than 25 retail investors", "Internal memos among employees"], answer: 2, explanation: "Retail communications (to 25+ retail investors) require principal pre-approval. Correspondence and institutional communications do not require prior approval but must still be supervised." },
    { q: "When using past performance in advertising, firms must:", options: ["Guarantee that results will be repeated", "Include disclosures that past performance does not guarantee future results", "Only show periods with positive returns", "Avoid any mention of past performance"], answer: 1, explanation: "Past performance disclosures must note that results are not indicative of future performance. Selective presentation of only good periods is prohibited." }
  ]
},

14: {
  title: "Ethical Practices and Obligations",
  section: "Section III — Laws, Regulations & Guidelines",
  description: "Fiduciary duty, conflicts of interest, prohibited practices, disclosure requirements, and ethical standards for IAs and IARs.",
  concepts: [
    {
      title: "Fiduciary Duty",
      content: `
        <p>Investment advisers and IARs owe clients a <strong>fiduciary duty</strong> — the highest standard of care in financial services.</p>
        <p>Fiduciary duty has two components:</p>
        <ul>
          <li><strong>Duty of loyalty</strong> — put client interests ahead of your own; avoid or disclose conflicts of interest</li>
          <li><strong>Duty of care</strong> — provide advice that is in the client's best interest; conduct reasonable investigation</li>
        </ul>
        <div class="key-point">An IA cannot eliminate fiduciary duty by contract. Any clause purporting to waive the fiduciary standard is void.</div>
      `
    },
    {
      title: "Prohibited Practices",
      content: `
        <ul>
          <li><strong>Churning</strong> — excessive trading in a client account to generate commissions; not applicable to fee-based IA accounts but still an ethical violation</li>
          <li><strong>Front-running</strong> — trading for personal account ahead of a large client order that will move the price</li>
          <li><strong>Selling away</strong> — selling securities not offered or approved by the employing firm</li>
          <li><strong>Unauthorized trading</strong> — placing trades without client authorization (unless discretionary authority granted)</li>
          <li><strong>Misrepresentation</strong> — making false or misleading statements about securities or the adviser</li>
          <li><strong>Commingling</strong> — mixing client funds with the adviser's own funds</li>
          <li><strong>Guaranteeing returns</strong> — promising specific returns or no losses</li>
          <li><strong>Sharing in client profits/losses</strong> — participating in client account gains/losses without proper authorization and qualification</li>
        </ul>
      `
    },
    {
      title: "Conflicts of Interest and Disclosure",
      content: `
        <p>IAs must <strong>disclose all material conflicts of interest</strong> to clients. Material conflicts include:</p>
        <ul>
          <li>Receiving compensation from third parties (12b-1 fees, referral fees)</li>
          <li>Acting as both adviser and broker-dealer (dual registrant)</li>
          <li>Recommending securities in which the IA has an ownership interest</li>
          <li>Directing client trades to affiliated broker-dealers</li>
          <li>Soft dollar arrangements — receiving research/services in exchange for directing client trades to specific brokers</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Disclosure alone is not always sufficient — some conflicts must be avoided entirely. Disclosure does not cure all conflicts.</div>
      `
    },
    {
      title: "Custody of Client Assets",
      content: `
        <p>If an IA has <strong>custody</strong> of client funds or securities, additional requirements apply:</p>
        <ul>
          <li>Must notify the state administrator promptly</li>
          <li>Must maintain client assets with a qualified custodian (bank, BD)</li>
          <li>Must send quarterly account statements to clients</li>
          <li>SEC-registered advisers with custody must undergo annual <strong>surprise audit</strong> by independent accountant</li>
          <li>Having authority to deduct fees from client accounts = custody</li>
          <li>Receiving client checks made out to the IA = custody</li>
        </ul>
      `
    },
    {
      title: "Privacy (Regulation S-P)",
      content: `
        <p><strong>Regulation S-P</strong> (SEC) governs the privacy of customer information:</p>
        <ul>
          <li>Must provide clients with an <strong>initial privacy notice</strong> when relationship begins</li>
          <li>Must provide <strong>annual privacy notices</strong> thereafter</li>
          <li>Clients must be given the opportunity to <strong>opt out</strong> of sharing their information with unaffiliated third parties</li>
          <li>Cannot share private information with affiliates without client consent (opt-in for some sharing)</li>
          <li><strong>Safeguards Rule</strong> — must establish security procedures to protect client information</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Fiduciary Duty", def: "The highest standard of care — an obligation to act in the client's best interest, combining duty of loyalty (avoid conflicts) and duty of care (sound advice)." },
    { term: "Churning", def: "Excessive trading in a client account primarily to generate commissions, not in the client's interest." },
    { term: "Front-Running", def: "Trading for one's personal account based on advance knowledge of a pending client order that will move the market price." },
    { term: "Selling Away", def: "An agent selling securities not offered or approved by their employing firm — a serious violation." },
    { term: "Commingling", def: "Illegally mixing client funds with the adviser's or firm's own funds." },
    { term: "Soft Dollars", def: "Arrangements where an adviser directs client trades to a specific broker in exchange for research services or other benefits." },
    { term: "Custody (IA)", def: "An IA has custody when they hold, directly or indirectly, client funds or securities. Triggers additional safeguards including surprise audits." },
    { term: "Regulation S-P", def: "SEC privacy regulation requiring financial firms to give clients initial and annual privacy notices and the opportunity to opt out of information sharing." },
    { term: "Duty of Loyalty", def: "Component of fiduciary duty requiring the adviser to put client interests ahead of their own and to disclose or avoid conflicts of interest." },
    { term: "Duty of Care", def: "Component of fiduciary duty requiring the adviser to provide suitable, well-researched advice in the client's best interest." }
  ],
  quiz: [
    { q: "Fiduciary duty for investment advisers consists of:", options: ["Duty to maximize returns and minimize taxes", "Duty of loyalty and duty of care", "Duty to follow client instructions regardless of consequences", "Duty to generate commissions"], answer: 1, explanation: "Fiduciary duty has two components: duty of loyalty (client first, avoid conflicts) and duty of care (provide competent, suitable advice)." },
    { q: "An IA that mixes client funds with their own personal funds is guilty of:", options: ["Churning", "Front-running", "Commingling", "Selling away"], answer: 2, explanation: "Commingling — mixing client funds with firm or personal funds — is strictly prohibited and a serious ethical/legal violation." },
    { q: "An adviser who trades their personal account just before placing a large client order that will move the price is engaging in:", options: ["Churning", "Front-running", "Selling away", "Unauthorized trading"], answer: 1, explanation: "Front-running is trading ahead of client orders to profit from the price movement the client's trade will cause — a serious ethical violation." },
    { q: "Under Regulation S-P, clients must receive a privacy notice:", options: ["Only if they request it", "Annually, and initially when the relationship begins", "Every 5 years", "Only when information is shared with third parties"], answer: 1, explanation: "Reg S-P requires an initial privacy notice when the relationship begins and annual notices thereafter, with the opportunity to opt out of information sharing." },
    { q: "An investment adviser has CUSTODY of client assets when:", options: ["The adviser executes trades on behalf of clients", "The adviser has the ability to deduct advisory fees directly from client accounts", "The adviser provides investment recommendations only", "The adviser sends quarterly reports"], answer: 1, explanation: "The ability to directly deduct fees from client accounts constitutes custody — as does physically holding client funds or having a power of attorney over client accounts." },
    { q: "Which of the following is a prohibited practice for investment advisers?", options: ["Charging asset-based fees", "Guaranteeing a client will not lose money", "Recommending diversified portfolios", "Disclosing all material conflicts of interest"], answer: 1, explanation: "Guaranteeing returns or promising no losses is prohibited. It creates unrealistic expectations and violates anti-fraud provisions." },
    { q: "Soft dollar arrangements involve:", options: ["Paying clients in cash for referrals", "Receiving research or other benefits from a broker in exchange for directing client trades to that broker", "Charging clients reduced fees during market downturns", "Lending client securities for interest income"], answer: 1, explanation: "Soft dollars = directing client brokerage business to a specific broker in exchange for research, data, or other services — a conflict of interest that must be disclosed." },
    { q: "An IA's fiduciary duty:", options: ["Can be waived by client in writing", "Can be eliminated by including a waiver clause in the advisory contract", "Cannot be waived — any contractual clause attempting to waive it is void", "Only applies to institutional clients"], answer: 2, explanation: "Fiduciary duty cannot be waived by contract. Any clause in an advisory agreement purporting to waive or limit the fiduciary standard is void and unenforceable." }
  ]
},

15: {
  title: "Tax Considerations",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Federal income tax, capital gains, tax-advantaged accounts, tax-loss harvesting, and tax-efficient investing strategies.",
  concepts: [
    {
      title: "Capital Gains and Losses",
      content: `
        <ul>
          <li><strong>Short-term capital gain</strong> — asset held ≤ 1 year; taxed as ordinary income (up to 37%)</li>
          <li><strong>Long-term capital gain</strong> — asset held > 1 year; preferential rates: 0%, 15%, or 20% depending on income</li>
          <li><strong>Capital loss</strong> — can offset capital gains dollar-for-dollar</li>
          <li>Net capital losses can deduct up to <strong>$3,000</strong> per year against ordinary income; excess carries forward indefinitely</li>
        </ul>
        <div class="key-point">Long-term gains are taxed at lower rates — holding period matters significantly for after-tax returns.</div>
      `
    },
    {
      title: "Ordinary Income vs. Investment Income",
      content: `
        <ul>
          <li><strong>Ordinary income</strong> — wages, salary, interest, short-term gains; taxed at marginal rates (10%–37%)</li>
          <li><strong>Qualified dividends</strong> — paid by U.S. corporations or qualifying foreign corps; taxed at long-term capital gain rates (0/15/20%)</li>
          <li><strong>Non-qualified dividends</strong> — taxed as ordinary income</li>
          <li><strong>Net Investment Income Tax (NIIT)</strong> — 3.8% additional tax on net investment income for high earners (income above $200K single / $250K joint)</li>
        </ul>
      `
    },
    {
      title: "Tax-Loss Harvesting",
      content: `
        <p><strong>Tax-loss harvesting</strong> — selling securities at a loss to offset capital gains, reducing current tax liability.</p>
        <ul>
          <li><strong>Wash-sale rule</strong> — cannot repurchase a "substantially identical" security within 30 days before or after the sale for the loss to be deductible</li>
          <li>Disallowed wash-sale losses are added to the cost basis of the replacement security</li>
          <li>Strategy: sell losing position, buy a similar (but not substantially identical) security to maintain market exposure</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> The wash-sale rule window is 61 days total — 30 days before the sale + day of sale + 30 days after.</div>
      `
    },
    {
      title: "Tax-Advantaged Accounts",
      content: `
        <ul>
          <li><strong>Traditional IRA / 401(k)</strong> — contributions may be tax-deductible; grows tax-deferred; withdrawals taxed as ordinary income</li>
          <li><strong>Roth IRA / Roth 401(k)</strong> — contributions NOT deductible; grows tax-free; qualified withdrawals tax-free</li>
          <li><strong>Municipal bonds</strong> — interest exempt from federal income tax; may be state-exempt</li>
          <li><strong>529 plans</strong> — contributions after-tax; grows tax-free; withdrawals tax-free for qualified education expenses</li>
        </ul>
        <div class="key-point">High-tax bracket investors benefit most from tax-exempt and tax-deferred vehicles.</div>
      `
    },
    {
      title: "Cost Basis Methods",
      content: `
        <p>The method used to calculate cost basis affects the tax owed on a sale:</p>
        <ul>
          <li><strong>FIFO (First In, First Out)</strong> — oldest shares sold first; default IRS method</li>
          <li><strong>Specific identification</strong> — investor chooses which shares to sell; allows tax optimization</li>
          <li><strong>Average cost</strong> — used commonly for mutual fund shares</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Specific identification provides the most tax flexibility — allows selling the highest-cost shares to minimize gain or maximize loss.</div>
      `
    }
  ],
  flashcards: [
    { term: "Short-Term Capital Gain", def: "Profit from selling an asset held 1 year or less. Taxed as ordinary income (up to 37%)." },
    { term: "Long-Term Capital Gain", def: "Profit from selling an asset held more than 1 year. Taxed at preferential rates of 0%, 15%, or 20%." },
    { term: "Qualified Dividend", def: "A dividend eligible for long-term capital gain tax rates (0/15/20%) — must be paid by a U.S. corp or qualifying foreign corp and held the required period." },
    { term: "Wash-Sale Rule", def: "Disallows a capital loss deduction if a substantially identical security is purchased within 30 days before or after the sale." },
    { term: "Tax-Loss Harvesting", def: "Selling investments at a loss to offset capital gains and reduce current-year tax liability." },
    { term: "Net Investment Income Tax (NIIT)", def: "A 3.8% surtax on net investment income for taxpayers above $200K (single) or $250K (joint) income thresholds." },
    { term: "FIFO", def: "First In, First Out — a cost basis method where the oldest shares are considered sold first. The IRS default for most securities." },
    { term: "Specific Identification", def: "A cost basis method allowing investors to select exactly which shares are sold, providing maximum tax flexibility." },
    { term: "Capital Loss Carryforward", def: "Net capital losses exceeding the $3,000 annual deduction limit carry forward to future tax years until fully used." },
    { term: "Tax-Deferred Growth", def: "Investment earnings that are not taxed until withdrawn (e.g., traditional IRA, 401(k)). Allows compounding on the full pre-tax amount." }
  ],
  quiz: [
    { q: "An investor sells stock held for 14 months at a $10,000 gain. This gain is:", options: ["Taxed as ordinary income", "A short-term capital gain", "A long-term capital gain eligible for preferential rates", "Tax-exempt"], answer: 2, explanation: "Assets held more than 1 year qualify for long-term capital gain treatment — taxed at 0%, 15%, or 20% rather than ordinary income rates." },
    { q: "The wash-sale rule disallows a loss if a substantially identical security is repurchased within:", options: ["15 days before or after the sale", "30 days before or after the sale", "60 days after the sale only", "90 days before the sale"], answer: 1, explanation: "The wash-sale window is 30 days before AND 30 days after the sale date (61 days total). Buying back substantially identical securities in this window disallows the loss." },
    { q: "Qualified dividends are taxed at:", options: ["Ordinary income rates only", "A flat 10% rate", "Long-term capital gain rates (0%, 15%, or 20%)", "The same rate as short-term gains"], answer: 2, explanation: "Qualified dividends receive the same preferential tax treatment as long-term capital gains — 0%, 15%, or 20% depending on the investor's income." },
    { q: "An investor has $8,000 in net capital losses and no capital gains this year. They can deduct:", options: ["$0 — losses can only offset gains", "$3,000 against ordinary income this year; $5,000 carries forward", "$8,000 against ordinary income", "$3,000 per year — but no carryforward"], answer: 1, explanation: "Net capital losses can offset up to $3,000 of ordinary income per year. The remaining $5,000 carries forward to future tax years." },
    { q: "Tax-loss harvesting involves:", options: ["Avoiding all taxable events", "Selling losing positions to offset gains and reduce tax liability", "Only investing in tax-exempt securities", "Deferring all taxes until retirement"], answer: 1, explanation: "Tax-loss harvesting is the strategy of deliberately selling securities at a loss to offset realized capital gains, reducing the current year's tax bill." },
    { q: "Which cost basis method provides the MOST tax flexibility for investors?", options: ["FIFO (First In, First Out)", "LIFO (Last In, First Out)", "Average cost method", "Specific identification"], answer: 3, explanation: "Specific identification lets investors choose exactly which shares to sell — allowing them to select the highest-cost shares to minimize gain or maximize a deductible loss." },
    { q: "The Net Investment Income Tax (NIIT) of 3.8% applies to:", options: ["All investment income regardless of income level", "High-income taxpayers on income above $200K (single) / $250K (joint)", "Only dividends and interest, not capital gains", "Retirement account withdrawals only"], answer: 1, explanation: "The 3.8% NIIT applies to net investment income (dividends, interest, capital gains) for taxpayers above the income thresholds." },
    { q: "A Roth IRA differs from a Traditional IRA in that Roth:", options: ["Offers a tax deduction on contributions", "Grows tax-deferred but withdrawals are taxable", "Uses after-tax contributions and qualified withdrawals are tax-free", "Has higher contribution limits"], answer: 2, explanation: "Roth IRA: no tax deduction on contributions, but all qualified withdrawals (including earnings) are completely tax-free after age 59½ with 5-year holding." }
  ]
},

16: {
  title: "Types of Clients",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Individual, institutional, and business clients — their characteristics, needs, and account types.",
  concepts: [
    {
      title: "Individual Clients",
      content: `
        <ul>
          <li><strong>Retail investors</strong> — individual investors with general financial goals; protected by most investor protection laws</li>
          <li><strong>Accredited investors</strong> — net worth > $1M (excluding primary home) OR income > $200K ($300K joint); eligible for private placements</li>
          <li><strong>Qualified clients</strong> — net worth > $2.2M or $1.1M+ with the adviser; eligible for performance-based fees</li>
          <li><strong>Qualified purchasers</strong> — own > $5M in investments; eligible for certain exempt funds (3c-7 funds)</li>
        </ul>
      `
    },
    {
      title: "Institutional Clients",
      content: `
        <ul>
          <li><strong>Pension funds</strong> — manage retirement assets for employees; subject to ERISA</li>
          <li><strong>Endowments and foundations</strong> — long investment horizon; must balance growth with distributions</li>
          <li><strong>Insurance companies</strong> — need stable, income-producing investments to match liabilities</li>
          <li><strong>Banks</strong> — regulated separately; conservative investment requirements</li>
          <li><strong>Sovereign wealth funds</strong> — government-owned investment funds</li>
          <li><strong>Mutual funds</strong> — pool retail investors; regulated by Investment Company Act</li>
        </ul>
        <div class="key-point">Institutional clients typically have longer time horizons, higher risk tolerance, and more sophisticated investment needs than retail investors.</div>
      `
    },
    {
      title: "Business Entities as Clients",
      content: `
        <ul>
          <li><strong>Corporations</strong> — may need cash management, pension plan management</li>
          <li><strong>Partnerships</strong> — general partners have unlimited liability; limited partners have limited liability</li>
          <li><strong>Sole proprietorships</strong> — owner has unlimited personal liability</li>
          <li><strong>Trusts</strong> — legal arrangement where trustee manages assets for beneficiaries; types include revocable living trusts and irrevocable trusts</li>
          <li><strong>Estates</strong> — assets of a deceased person managed during probate</li>
        </ul>
      `
    },
    {
      title: "Trust Accounts",
      content: `
        <ul>
          <li><strong>Trustee</strong> — manages the trust assets; has fiduciary duty to beneficiaries</li>
          <li><strong>Grantor/Settlor</strong> — person who creates the trust</li>
          <li><strong>Beneficiary</strong> — receives benefits from the trust</li>
          <li><strong>Revocable trust</strong> — grantor can modify or terminate; assets still in grantor's estate for tax purposes</li>
          <li><strong>Irrevocable trust</strong> — cannot be changed once established; assets removed from grantor's estate; estate tax benefits</li>
          <li><strong>UGMA/UTMA</strong> — custodial accounts for minors; assets belong to the minor</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Accredited Investor", def: "Individual with net worth > $1M (excluding primary home) OR income > $200K ($300K joint). Eligible for private placements and certain exempt offerings." },
    { term: "Qualified Client", def: "Net worth > $2.2M or > $1.1M managed with the adviser. Eligible for performance-based fee arrangements." },
    { term: "Qualified Purchaser", def: "Individual or entity owning > $5M in investments. Eligible for certain private funds exempt under Section 3(c)(7) of the Investment Company Act." },
    { term: "Institutional Investor", def: "Organizations such as pension funds, endowments, insurance companies, and banks that invest large pools of capital." },
    { term: "Revocable Trust", def: "A trust that can be modified or terminated by the grantor during their lifetime. Assets remain in the grantor's taxable estate." },
    { term: "Irrevocable Trust", def: "A trust that cannot be changed once established. Assets are removed from the grantor's estate, potentially reducing estate taxes." },
    { term: "UGMA/UTMA", def: "Uniform Gift/Transfer to Minors Act — custodial accounts for minors. Assets become the minor's property and can be used freely once they reach majority." },
    { term: "Trustee", def: "A person or institution managing trust assets for beneficiaries under a fiduciary obligation." }
  ],
  quiz: [
    { q: "To qualify as an accredited investor based on income, an individual must have income exceeding:", options: ["$100,000 for single / $150,000 for joint filers", "$200,000 for single / $300,000 for joint filers", "$500,000 for single / $750,000 for joint", "$1 million for single or joint filers"], answer: 1, explanation: "Accredited investor income threshold: > $200K for single filers or > $300K joint for the past two years with expectation of same in current year." },
    { q: "A qualified purchaser differs from an accredited investor in that a qualified purchaser:", options: ["Has a lower net worth threshold", "Owns more than $5 million in investments", "Only includes institutional investors", "Must be registered with the SEC"], answer: 1, explanation: "Qualified purchaser threshold is $5M+ in investments — higher than accredited investor ($1M net worth). QPs can access certain 3(c)(7) exempt funds." },
    { q: "An irrevocable trust differs from a revocable trust in that an irrevocable trust:", options: ["Can be modified at any time by the grantor", "Keeps assets in the grantor's taxable estate", "Cannot be changed; assets are removed from the grantor's estate", "Is only used for charitable purposes"], answer: 2, explanation: "Irrevocable trusts cannot be modified once created. The key benefit: assets are outside the grantor's estate, potentially reducing estate taxes." },
    { q: "UGMA/UTMA accounts are characterized by:", options: ["Assets belonging to the custodian until age 21", "Assets belonging to the minor; custodian manages until majority age", "Tax-deductible contributions", "No limitation on annual gift amounts"], answer: 1, explanation: "In UGMA/UTMA accounts, the assets legally belong to the minor. The custodian manages them until the minor reaches majority (18 or 21 depending on state)." },
    { q: "Which type of institutional investor is subject to ERISA?", options: ["Endowments", "Sovereign wealth funds", "Private pension funds managing retirement assets for employees", "Insurance companies"], answer: 2, explanation: "ERISA (Employee Retirement Income Security Act) governs private-sector pension and retirement plans, imposing fiduciary duties on plan administrators." }
  ]
},

17: {
  title: "Client Profile",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Suitability, risk tolerance, time horizon, financial goals, and constructing an appropriate investment policy statement.",
  concepts: [
    {
      title: "Components of a Client Profile",
      content: `
        <p>Before making recommendations, advisers must gather comprehensive client information:</p>
        <ul>
          <li><strong>Financial situation</strong> — income, assets, liabilities, net worth, liquidity needs</li>
          <li><strong>Investment objectives</strong> — growth, income, capital preservation, total return</li>
          <li><strong>Risk tolerance</strong> — ability (financial capacity) AND willingness (psychological comfort) to take risk</li>
          <li><strong>Time horizon</strong> — how long until the client needs the money</li>
          <li><strong>Tax situation</strong> — marginal tax bracket, tax-loss carryforwards</li>
          <li><strong>Unique constraints</strong> — legal restrictions, ethical preferences (ESG), concentrated positions</li>
        </ul>
      `
    },
    {
      title: "Risk Tolerance",
      content: `
        <ul>
          <li><strong>Risk capacity</strong> — objective ability to absorb losses (financial factors: income stability, time horizon, savings rate)</li>
          <li><strong>Risk tolerance</strong> — subjective willingness to accept volatility (psychological)</li>
          <li>Both must be assessed — a mismatch creates problems</li>
          <li>Higher risk → potential for higher returns but more volatility</li>
          <li>Risk questionnaires, interviews, and scenario analysis are common tools</li>
        </ul>
        <div class="key-point">A recommendation is unsuitable if it exceeds either the client's risk capacity OR their risk tolerance.</div>
      `
    },
    {
      title: "Investment Objectives",
      content: `
        <ul>
          <li><strong>Capital preservation</strong> — protect principal; appropriate for short time horizons, low risk tolerance; emphasis on money market, T-bills, short-term bonds</li>
          <li><strong>Income</strong> — generate regular cash flow; bonds, dividend-paying stocks, REITs</li>
          <li><strong>Growth</strong> — long-term capital appreciation; equities; appropriate for longer time horizons</li>
          <li><strong>Total return</strong> — combination of income and growth</li>
          <li><strong>Speculation</strong> — high risk for potentially high return; options, concentrated positions</li>
        </ul>
      `
    },
    {
      title: "Investment Policy Statement (IPS)",
      content: `
        <p>An <strong>IPS</strong> is a written document that establishes guidelines for managing a client's portfolio.</p>
        <ul>
          <li>Documents client objectives, constraints, and risk tolerance</li>
          <li>Establishes target asset allocation and acceptable ranges</li>
          <li>Defines benchmarks for evaluating performance</li>
          <li>Specifies rebalancing guidelines</li>
          <li>Should be reviewed and updated regularly as client circumstances change</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> The IPS is the cornerstone document for managing a client relationship. It guides all investment decisions.</div>
      `
    },
    {
      title: "Suitability and Know Your Customer (KYC)",
      content: `
        <p>Suitability requires that recommendations be appropriate given the client's specific profile. KYC requires gathering and maintaining client information.</p>
        <ul>
          <li>Must gather info BEFORE making recommendations</li>
          <li>Update client profile when circumstances change</li>
          <li>Document the basis for recommendations</li>
          <li>Suitability applies to the overall portfolio strategy AND individual recommendations</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Investment Policy Statement (IPS)", def: "A written document outlining a client's investment objectives, risk tolerance, time horizon, and guidelines for managing their portfolio." },
    { term: "Risk Tolerance", def: "A client's willingness (psychological) and ability (financial) to accept investment risk and volatility." },
    { term: "Risk Capacity", def: "The objective, financial ability to absorb investment losses — based on income, net worth, time horizon, and liquidity needs." },
    { term: "Capital Preservation", def: "Investment objective focused on protecting principal from loss. Suitable for short time horizons and low risk tolerance." },
    { term: "Total Return", def: "An investment objective combining both income (dividends/interest) and capital appreciation." },
    { term: "Know Your Customer (KYC)", def: "The obligation to gather and maintain sufficient client information to make suitable investment recommendations." },
    { term: "Suitability", def: "The requirement that investment recommendations be appropriate for a client's specific financial situation, objectives, and risk tolerance." },
    { term: "Time Horizon", def: "The length of time a client expects to hold investments before needing the funds. Longer horizons generally allow higher risk." }
  ],
  quiz: [
    { q: "Before making investment recommendations, an adviser must:", options: ["Check whether the investment is currently performing well", "Gather comprehensive information about the client's financial situation, objectives, and risk tolerance", "Ensure the investment generates the highest possible commission", "Verify that the client has at least $100,000 to invest"], answer: 1, explanation: "Know Your Customer (KYC) obligations require gathering client information before making any recommendation to ensure suitability." },
    { q: "A client with a 30-year time horizon and high risk tolerance would most likely have an investment objective of:", options: ["Capital preservation", "Income only", "Growth", "Liquidity management"], answer: 2, explanation: "Long time horizon + high risk tolerance = growth objective is appropriate. Time allows recovery from market downturns; high risk tolerance accepts volatility." },
    { q: "The difference between risk tolerance and risk capacity is that risk capacity:", options: ["Is psychological and subjective", "Is the objective financial ability to absorb losses", "Only applies to institutional investors", "Is determined by the adviser without client input"], answer: 1, explanation: "Risk capacity = objective financial ability (can they afford losses?). Risk tolerance = subjective willingness (are they comfortable with losses?). Both must be assessed." },
    { q: "An Investment Policy Statement (IPS) typically includes:", options: ["Daily trading instructions", "Client objectives, constraints, target allocation, and performance benchmarks", "Tax returns and personal financial statements", "Specific security selections"], answer: 1, explanation: "The IPS documents objectives, risk tolerance, time horizon, constraints, target asset allocation, and benchmarks — it's a guiding framework, not day-to-day trading instructions." },
    { q: "A recommendation is considered unsuitable if it:", options: ["Generates a lower return than a benchmark", "Exceeds the client's risk capacity or risk tolerance", "Is in a sector the client is unfamiliar with", "Involves securities traded on foreign exchanges"], answer: 1, explanation: "Suitability requires recommendations to align with both the client's financial ability to bear risk (capacity) and their psychological comfort with risk (tolerance)." }
  ]
},

18: {
  title: "Retirement Plans Including ERISA Issues and Educational Funding",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Qualified plans, IRAs, ERISA fiduciary rules, Social Security, and education savings accounts.",
  concepts: [
    {
      title: "IRA Accounts",
      content: `
        <ul>
          <li><strong>Traditional IRA</strong> — contributions may be tax-deductible; grows tax-deferred; withdrawals taxed as ordinary income; required minimum distributions (RMDs) starting at age 73</li>
          <li><strong>Roth IRA</strong> — no deduction; grows tax-free; qualified withdrawals tax-free; NO RMDs during owner's lifetime; income limits apply for contributions</li>
          <li><strong>SEP IRA</strong> — for self-employed; employer contributes; high contribution limit (25% of compensation, up to ~$66K)</li>
          <li><strong>SIMPLE IRA</strong> — for small employers; employee and employer contribute; lower contribution limit than SEP</li>
          <li>Contribution limit (2024): <strong>$7,000/year</strong> ($8,000 if age 50+, catch-up contribution)</li>
          <li>Early withdrawal penalty: <strong>10%</strong> if under age 59½ (plus ordinary income tax)</li>
        </ul>
      `
    },
    {
      title: "Employer-Sponsored Plans",
      content: `
        <ul>
          <li><strong>401(k)</strong> — private sector; employee contributions pre-tax (or Roth after-tax); employer may match; 2024 limit: $23,000 ($30,500 with catch-up)</li>
          <li><strong>403(b)</strong> — for non-profits, schools, hospitals; similar to 401(k)</li>
          <li><strong>457(b)</strong> — for state/local government employees; no 10% early withdrawal penalty</li>
          <li><strong>Defined Benefit (DB) Plan</strong> — traditional pension; employer bears investment risk; benefit defined by formula (years of service × salary)</li>
          <li><strong>Defined Contribution (DC) Plan</strong> — 401(k) type; employee bears investment risk; contribution defined, not the benefit</li>
        </ul>
        <div class="key-point">DB plans: employer bears risk. DC plans: employee bears risk. This is a key exam distinction.</div>
      `
    },
    {
      title: "ERISA",
      content: `
        <p><strong>ERISA (Employee Retirement Income Security Act of 1974)</strong> governs private-sector pension and benefit plans.</p>
        <ul>
          <li>Establishes <strong>fiduciary duties</strong> for plan administrators and investment managers</li>
          <li>Requires prudent investor standard</li>
          <li>Prohibits certain transactions (self-dealing, conflicts of interest)</li>
          <li>Requires diversification of plan assets</li>
          <li>Establishes vesting schedules — employees earn rights to employer contributions over time</li>
          <li><strong>PBGC (Pension Benefit Guaranty Corporation)</strong> — insures defined benefit plans up to certain limits</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> ERISA applies to PRIVATE sector plans — not government or church plans.</div>
      `
    },
    {
      title: "Required Minimum Distributions (RMDs)",
      content: `
        <ul>
          <li>Traditional IRA, 401(k), and most retirement accounts require RMDs starting at age <strong>73</strong> (SECURE 2.0 Act)</li>
          <li>RMD amount = account balance ÷ IRS life expectancy factor</li>
          <li>Roth IRAs do NOT have RMDs during the owner's lifetime</li>
          <li>Penalty for NOT taking RMD: <strong>25%</strong> of the amount not withdrawn (reduced from 50% under SECURE 2.0)</li>
          <li>RMDs cannot be rolled over to another retirement account</li>
        </ul>
      `
    },
    {
      title: "Education Savings Accounts",
      content: `
        <ul>
          <li><strong>529 Plan</strong> — state-sponsored; after-tax contributions; tax-free growth; withdrawals tax-free for qualified education expenses (college, K-12 up to $10K/year); no income limits; can change beneficiary</li>
          <li><strong>Coverdell ESA</strong> — $2,000/year contribution limit; income limits apply; tax-free for qualified education expenses (K-12 and college); must use by age 30</li>
          <li><strong>UGMA/UTMA</strong> — custodial accounts; count as student assets in financial aid calculations (less favorable than 529)</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> 529 plans have no contribution limits (subject to gift tax rules) and no income limits — broader than Coverdell ESAs.</div>
      `
    }
  ],
  flashcards: [
    { term: "Traditional IRA", def: "Individual retirement account with potentially tax-deductible contributions, tax-deferred growth, and taxable withdrawals. RMDs required starting at age 73." },
    { term: "Roth IRA", def: "IRA with after-tax contributions, tax-free growth, and tax-free qualified withdrawals. No RMDs during owner's lifetime." },
    { term: "RMD (Required Minimum Distribution)", def: "Mandatory annual withdrawals from traditional IRAs and 401(k)s starting at age 73. Roth IRAs are exempt." },
    { term: "401(k)", def: "Employer-sponsored defined contribution plan for private-sector employees. Employee deferrals pre-tax (or Roth); employer may match. 2024 limit: $23,000." },
    { term: "Defined Benefit Plan", def: "Pension plan where the employer promises a specific monthly benefit at retirement. Employer bears investment risk." },
    { term: "Defined Contribution Plan", def: "Retirement plan (e.g., 401k) where contributions are defined but the eventual benefit depends on investment performance. Employee bears investment risk." },
    { term: "ERISA", def: "Employee Retirement Income Security Act (1974) — governs private-sector pension plans, imposing fiduciary duties on plan administrators." },
    { term: "SEP IRA", def: "Simplified Employee Pension IRA — for self-employed individuals and small businesses. Employer only contributions; high limit (~25% of compensation)." },
    { term: "529 Plan", def: "State-sponsored education savings plan with after-tax contributions, tax-free growth, and tax-free withdrawals for qualified education expenses." },
    { term: "Coverdell ESA", def: "Education savings account with a $2,000 annual contribution limit and income restrictions. Tax-free for qualified K-12 and college expenses." },
    { term: "PBGC", def: "Pension Benefit Guaranty Corporation — federal agency that insures private defined benefit pension plans in case of plan termination." }
  ],
  quiz: [
    { q: "Required minimum distributions (RMDs) from a Traditional IRA must begin at age:", options: ["59½", "65", "70½", "73"], answer: 3, explanation: "Under the SECURE 2.0 Act, RMDs must begin at age 73. Roth IRAs are exempt from RMDs during the owner's lifetime." },
    { q: "The primary difference between a defined benefit and a defined contribution plan is:", options: ["DB plans are for government workers only", "In DB plans the employer bears the investment risk; in DC plans the employee bears it", "DC plans guarantee a specific retirement income", "DB plans have higher contribution limits"], answer: 1, explanation: "DB (pension) plans promise a specific benefit — employer bears risk. DC plans (401k) define only the contribution — employee bears the investment risk." },
    { q: "ERISA applies to:", options: ["All retirement plans including government and church plans", "Only private-sector employer-sponsored pension and benefit plans", "Only 401(k) plans — not defined benefit plans", "Only plans with more than 100 participants"], answer: 1, explanation: "ERISA governs private-sector plans. Government (public) plans and church plans are generally exempt from ERISA." },
    { q: "A Roth IRA differs from a Traditional IRA in that:", options: ["Roth contributions are tax-deductible", "Roth has required minimum distributions at age 73", "Roth withdrawals are tax-free if qualified, and no RMDs during owner's lifetime", "Roth has lower contribution limits"], answer: 2, explanation: "Roth: after-tax contributions, tax-free qualified withdrawals, NO lifetime RMDs. Traditional: potentially deductible contributions, taxable withdrawals, RMDs at 73." },
    { q: "A 529 plan is used to save for:", options: ["Retirement only", "Health care expenses", "Qualified education expenses (college and K-12 up to $10K/year)", "First-time home purchases only"], answer: 2, explanation: "529 plans are education savings plans — withdrawals are tax-free for qualified education expenses including college tuition and K-12 (up to $10K/year)." },
    { q: "The early withdrawal penalty from an IRA before age 59½ is:", options: ["5%", "10%", "15%", "20%"], answer: 1, explanation: "A 10% penalty applies to early withdrawals from most retirement accounts before age 59½, in addition to ordinary income tax on the amount withdrawn." },
    { q: "A SEP IRA is most suitable for:", options: ["Large corporations with union employees", "Self-employed individuals and small business owners", "Government employees", "Non-profit organizations"], answer: 1, explanation: "SEP IRAs are designed for self-employed individuals and small businesses. The employer makes all contributions; limits are based on a percentage of compensation." },
    { q: "Which education savings plan has a $2,000 annual contribution limit and income restrictions?", options: ["529 Plan", "Coverdell ESA", "UGMA Account", "Roth IRA used for education"], answer: 1, explanation: "Coverdell ESAs (formerly Education IRAs) have a $2,000/year contribution limit and phase out at higher income levels. 529s have no contribution limit or income restriction." }
  ]
},

19: {
  title: "Types of Investment Risks",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Market, credit, liquidity, inflation, interest rate, and other key risks investors face.",
  concepts: [
    {
      title: "Systematic vs. Unsystematic Risk",
      content: `
        <ul>
          <li><strong>Systematic risk (market risk)</strong> — affects the entire market; CANNOT be diversified away; measured by beta
            <ul><li>Examples: recessions, interest rate changes, inflation, geopolitical events</li></ul>
          </li>
          <li><strong>Unsystematic risk (company/industry specific)</strong> — affects only one company or industry; CAN be reduced through diversification
            <ul><li>Examples: management changes, product recalls, lawsuits, labor strikes</li></ul>
          </li>
        </ul>
        <div class="key-point">Diversification eliminates unsystematic risk. You cannot diversify away systematic risk — you can only manage it through hedging or asset allocation.</div>
      `
    },
    {
      title: "Key Risk Types",
      content: `
        <ul>
          <li><strong>Market risk</strong> — risk of losses from overall market movements</li>
          <li><strong>Credit/default risk</strong> — risk that issuer fails to make payments; greater for lower-rated bonds</li>
          <li><strong>Interest rate risk</strong> — risk of bond price decline when rates rise; greater for longer duration</li>
          <li><strong>Inflation risk (purchasing power risk)</strong> — risk that returns don't keep pace with inflation</li>
          <li><strong>Liquidity risk</strong> — risk of not being able to sell an asset quickly at fair value</li>
          <li><strong>Reinvestment risk</strong> — risk that coupon payments must be reinvested at lower future rates</li>
          <li><strong>Currency risk (exchange rate risk)</strong> — risk that foreign currency fluctuations reduce returns</li>
          <li><strong>Political/country risk</strong> — risk from political instability or foreign government actions</li>
          <li><strong>Concentration risk</strong> — too much exposure to one security, sector, or geography</li>
          <li><strong>Regulatory risk</strong> — risk of adverse regulatory changes affecting an industry</li>
        </ul>
      `
    },
    {
      title: "Measuring Risk",
      content: `
        <ul>
          <li><strong>Beta (β)</strong> — measures systematic risk; market beta = 1.0
            <ul>
              <li>β > 1: more volatile than market (aggressive)</li>
              <li>β < 1: less volatile than market (defensive)</li>
              <li>β = 0: uncorrelated with market (e.g., cash)</li>
              <li>β < 0: moves inversely (e.g., inverse funds, gold sometimes)</li>
            </ul>
          </li>
          <li><strong>Standard deviation</strong> — total risk (systematic + unsystematic); measures volatility of returns</li>
          <li><strong>R-squared (R²)</strong> — measures how much of a fund's movement is explained by the benchmark (0–100); high R² = fund tracks benchmark closely</li>
        </ul>
      `
    },
    {
      title: "Specific Risks for Fixed Income",
      content: `
        <ul>
          <li><strong>Interest rate risk</strong> — prices fall when rates rise; longer duration = more risk</li>
          <li><strong>Credit risk</strong> — default probability; mitigated by buying higher-rated bonds</li>
          <li><strong>Call risk</strong> — issuer calls the bond early when rates fall; investor must reinvest at lower rates</li>
          <li><strong>Prepayment risk</strong> — mortgage-backed securities pay off early when rates fall</li>
          <li><strong>Extension risk</strong> — MBS extend maturity when rates rise</li>
          <li><strong>Reinvestment risk</strong> — coupons must be reinvested at lower future rates</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Systematic Risk", def: "Market-wide risk that affects all investments and cannot be eliminated through diversification. Measured by beta." },
    { term: "Unsystematic Risk", def: "Company or industry-specific risk that CAN be reduced through diversification (e.g., management changes, lawsuits)." },
    { term: "Beta (β)", def: "Measures a security's systematic risk relative to the market. Market = 1.0. Higher beta = more volatile than market." },
    { term: "Inflation Risk", def: "The risk that investment returns will not keep pace with inflation, reducing purchasing power over time." },
    { term: "Liquidity Risk", def: "The risk of being unable to sell an investment quickly at a fair price without significant price concession." },
    { term: "Credit Risk", def: "The risk that a bond issuer will fail to make timely principal or interest payments." },
    { term: "Reinvestment Risk", def: "The risk that cash flows (coupons) must be reinvested at lower future interest rates." },
    { term: "Currency Risk", def: "The risk that changes in exchange rates will adversely affect the return on foreign investments." },
    { term: "Interest Rate Risk", def: "The risk that rising interest rates will cause bond prices to fall. Longer duration = greater interest rate risk." },
    { term: "Concentration Risk", def: "Risk arising from having too much of a portfolio in a single security, sector, or geography." },
    { term: "Standard Deviation", def: "A statistical measure of total investment risk (volatility of returns). Higher SD = more volatile = more risk." }
  ],
  quiz: [
    { q: "Which type of risk CANNOT be eliminated through diversification?", options: ["Unsystematic risk", "Company-specific risk", "Systematic (market) risk", "Industry risk"], answer: 2, explanation: "Systematic risk affects the entire market and cannot be diversified away. Unsystematic (company/industry) risk can be reduced through diversification." },
    { q: "A stock with a beta of 1.5 would be expected to:", options: ["Be uncorrelated with the market", "Move inversely with the market", "Rise 15% if the market rises 10%", "Be less volatile than the market"], answer: 2, explanation: "Beta of 1.5 means the stock is 50% more volatile than the market. If the market rises 10%, the stock would be expected to rise approximately 15%." },
    { q: "Reinvestment risk is most relevant for investors who:", options: ["Hold stocks for the long term", "Receive regular coupon payments that must be reinvested at future rates", "Invest in zero-coupon bonds", "Hold cash in money market funds"], answer: 1, explanation: "Reinvestment risk affects bond investors who receive coupon payments — if rates fall, those coupons must be reinvested at lower yields, reducing total return." },
    { q: "Which investment has the LOWEST liquidity risk?", options: ["Real estate", "Hedge fund with a lock-up period", "Large-cap U.S. stocks listed on NYSE", "Private equity"], answer: 2, explanation: "Large-cap stocks on major exchanges trade millions of shares daily — highly liquid. Real estate, hedge funds, and private equity are illiquid." },
    { q: "Inflation risk is most significant for investors holding:", options: ["TIPS (Treasury Inflation-Protected Securities)", "Long-term fixed-rate bonds", "Real estate", "Commodities"], answer: 1, explanation: "Long-term fixed-rate bonds pay a fixed coupon — if inflation rises, those fixed payments buy less over time, eroding real purchasing power." },
    { q: "Unsystematic risk in a portfolio can be reduced by:", options: ["Investing in Treasury bonds only", "Diversifying across many different securities and sectors", "Increasing portfolio beta", "Investing in a single high-quality stock"], answer: 1, explanation: "Diversification across different securities, sectors, and asset classes reduces unsystematic (specific) risk by not being overly dependent on any single company or industry." },
    { q: "Currency risk would affect a U.S. investor who:", options: ["Buys U.S. Treasury bonds", "Invests in a foreign stock denominated in euros", "Holds domestic municipal bonds", "Invests in a U.S. REIT"], answer: 1, explanation: "When investing in foreign securities, changes in exchange rates between the U.S. dollar and the foreign currency can help or hurt returns." },
    { q: "Standard deviation as a risk measure differs from beta in that standard deviation:", options: ["Only measures systematic risk", "Measures total risk (systematic + unsystematic)", "Measures only company-specific risk", "Is always equal to beta"], answer: 1, explanation: "Standard deviation measures total volatility (all sources of risk). Beta measures only systematic (market) risk relative to the benchmark." }
  ]
},

20: {
  title: "Analytical Methods",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Fundamental analysis, technical analysis, quantitative methods, time value of money, and economic analysis.",
  concepts: [
    {
      title: "Fundamental Analysis",
      content: `
        <p><strong>Fundamental analysis</strong> evaluates a security's intrinsic value based on financial and economic factors.</p>
        <ul>
          <li><strong>Top-down</strong> — macro economy → industry → company</li>
          <li><strong>Bottom-up</strong> — identify undervalued companies first, then check macro factors</li>
          <li>Key metrics: P/E, P/B, EPS growth, ROE, free cash flow, dividend yield</li>
          <li>Goal: determine if stock is <strong>undervalued</strong> (buy) or <strong>overvalued</strong> (sell/avoid)</li>
        </ul>
      `
    },
    {
      title: "Technical Analysis",
      content: `
        <p><strong>Technical analysis</strong> studies historical price and volume patterns to predict future movements.</p>
        <ul>
          <li><strong>Support</strong> — price floor; buyers emerge; breach is bearish signal</li>
          <li><strong>Resistance</strong> — price ceiling; sellers emerge; breakout is bullish signal</li>
          <li><strong>Moving averages</strong> — smooth price data; 50-day and 200-day MAs are key</li>
          <li><strong>Head and shoulders</strong> — bearish reversal pattern</li>
          <li><strong>Double top/bottom</strong> — reversal patterns</li>
          <li><strong>RSI</strong> — >70 overbought, <30 oversold</li>
          <li><strong>MACD</strong> — momentum indicator</li>
          <li><strong>Volume</strong> — confirms price trends; rising price + rising volume = strong trend</li>
        </ul>
      `
    },
    {
      title: "Time Value of Money",
      content: `
        <div class="formula-box">Future Value: FV = PV × (1 + r)ⁿ<br>Present Value: PV = FV ÷ (1 + r)ⁿ<br>Rule of 72: Years to double = 72 ÷ rate</div>
        <ul>
          <li><strong>Annuity</strong> — series of equal payments at regular intervals</li>
          <li><strong>Ordinary annuity</strong> — payments at END of period</li>
          <li><strong>Annuity due</strong> — payments at BEGINNING of period (worth slightly more)</li>
          <li><strong>Net Present Value (NPV)</strong> — present value of cash inflows minus outflows; positive NPV = value-adding investment</li>
          <li><strong>Internal Rate of Return (IRR)</strong> — discount rate that makes NPV = 0</li>
        </ul>
      `
    },
    {
      title: "Efficient Market Hypothesis (EMH)",
      content: `
        <ul>
          <li><strong>Weak form</strong> — prices reflect all past price data; technical analysis cannot consistently beat market</li>
          <li><strong>Semi-strong form</strong> — prices reflect all public information; neither technical nor fundamental analysis can consistently beat market</li>
          <li><strong>Strong form</strong> — prices reflect ALL information (including insider info); even insiders cannot consistently beat market</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Most academics believe in at least semi-strong efficiency. Evidence of insider trading success challenges strong form.</div>
      `
    }
  ],
  flashcards: [
    { term: "Fundamental Analysis", def: "Evaluating a security's intrinsic value based on financial statements, economic factors, and industry analysis." },
    { term: "Technical Analysis", def: "Predicting future price movements using historical price and volume data, charts, and patterns." },
    { term: "Support Level", def: "A price level where a security tends to find buying interest; a price 'floor.' Breaking below support is bearish." },
    { term: "Resistance Level", def: "A price level where a security tends to find selling pressure; a price 'ceiling.' Breaking above resistance is bullish." },
    { term: "Rule of 72", def: "Estimates the years needed to double an investment: Years = 72 ÷ Annual Interest Rate." },
    { term: "NPV (Net Present Value)", def: "Present value of all future cash inflows minus outflows. Positive NPV = value-adding project." },
    { term: "IRR (Internal Rate of Return)", def: "The discount rate that makes NPV equal to zero. If IRR > required return, accept the project." },
    { term: "RSI (Relative Strength Index)", def: "Technical momentum indicator. Above 70 = overbought (potential sell signal). Below 30 = oversold (potential buy signal)." },
    { term: "Moving Average", def: "A technical indicator that smooths price data over a specified period to identify trends. 50-day and 200-day MAs are widely used." }
  ],
  quiz: [
    { q: "A technical analyst identifies a 'head and shoulders' pattern. This is typically interpreted as:", options: ["A bullish continuation signal", "A bearish reversal signal", "A neutral consolidation pattern", "A breakout above resistance"], answer: 1, explanation: "The head and shoulders pattern is a classic bearish reversal — it signals that an uptrend is ending and a downtrend may begin." },
    { q: "Using the Rule of 72, an investment earning 6% per year will double in approximately:", options: ["6 years", "8 years", "12 years", "18 years"], answer: 2, explanation: "Rule of 72: 72 ÷ 6 = 12 years to double the investment." },
    { q: "Under the semi-strong form of the Efficient Market Hypothesis:", options: ["Technical analysis alone can beat the market", "Neither technical nor fundamental analysis can consistently beat the market", "Only insiders can beat the market", "No one can ever outperform the market"], answer: 1, explanation: "Semi-strong EMH says prices reflect all publicly available information — so neither charts (technical) nor financial statements (fundamental) can consistently generate excess returns." },
    { q: "A stock's RSI reading of 25 suggests:", options: ["The stock is overbought and may fall", "The stock is oversold and may be a buying opportunity", "The stock is at fair value", "The stock has strong upward momentum"], answer: 1, explanation: "RSI below 30 = oversold conditions — the stock may have fallen too far and a rebound is possible. RSI above 70 = overbought." },
    { q: "Bottom-up fundamental analysis begins with:", options: ["Analyzing the overall macroeconomy first", "Identifying undervalued individual companies, then considering industry and macro factors", "Technical chart patterns", "Interest rate forecasting"], answer: 1, explanation: "Bottom-up analysis starts with individual company evaluation — finding specific undervalued stocks regardless of broader macro or industry conditions." },
    { q: "An investment with a positive NPV (Net Present Value) means:", options: ["The project will break even exactly", "The investment will lose money", "The investment creates value — returns exceed the required rate", "The IRR equals the discount rate"], answer: 2, explanation: "Positive NPV means the present value of future cash flows exceeds the initial investment cost — the project creates value and should be accepted." }
  ]
},

21: {
  title: "Portfolio Management Styles, Strategies & Techniques",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Modern Portfolio Theory, asset allocation, investment styles, rebalancing, and portfolio construction.",
  concepts: [
    {
      title: "Modern Portfolio Theory (MPT)",
      content: `
        <p><strong>MPT</strong> (Harry Markowitz, 1952) holds that rational investors maximize expected return for a given level of risk through diversification.</p>
        <ul>
          <li><strong>Efficient frontier</strong> — set of optimal portfolios offering highest expected return for each level of risk</li>
          <li><strong>Diversification</strong> — combining assets with low correlation reduces portfolio risk without necessarily reducing expected return</li>
          <li>The key is <strong>correlation</strong> between assets, not just the number of assets</li>
          <li>Total risk = systematic risk + unsystematic risk</li>
          <li>A well-diversified portfolio eliminates unsystematic risk; only systematic risk remains</li>
        </ul>
      `
    },
    {
      title: "Capital Market Theory and CAPM",
      content: `
        <p><strong>CAPM (Capital Asset Pricing Model)</strong> describes the expected return of an asset based on its systematic risk (beta).</p>
        <div class="formula-box">Expected Return = Risk-Free Rate + β × (Market Return − Risk-Free Rate)<br>= Rf + β × (Equity Risk Premium)</div>
        <ul>
          <li><strong>Risk-free rate</strong> — typically the T-bill rate</li>
          <li><strong>Equity risk premium</strong> — excess return of market over risk-free rate</li>
          <li><strong>Security Market Line (SML)</strong> — plots expected return vs. beta; assets above SML = undervalued; below = overvalued</li>
          <li><strong>Capital Market Line (CML)</strong> — plots risk/return for efficient portfolios; uses standard deviation (not beta)</li>
        </ul>
      `
    },
    {
      title: "Investment Styles",
      content: `
        <ul>
          <li><strong>Growth investing</strong> — focus on companies with high earnings growth potential; higher P/E; more volatile</li>
          <li><strong>Value investing</strong> — focus on undervalued companies trading below intrinsic value; lower P/E, P/B</li>
          <li><strong>Income investing</strong> — focus on dividend-paying stocks and bonds for regular income</li>
          <li><strong>Large-cap vs. small-cap</strong> — large-cap = more stable; small-cap = higher potential but more volatile</li>
          <li><strong>Active management</strong> — portfolio manager selects securities to beat benchmark; higher fees</li>
          <li><strong>Passive management (indexing)</strong> — tracks an index; lower fees; most active managers underperform over time</li>
        </ul>
      `
    },
    {
      title: "Asset Allocation",
      content: `
        <ul>
          <li><strong>Strategic asset allocation</strong> — long-term target weights based on client objectives; rebalanced periodically</li>
          <li><strong>Tactical asset allocation</strong> — short-term deviations from strategic targets to exploit market opportunities</li>
          <li><strong>Rebalancing</strong> — periodically restoring portfolio to target allocation; "buy low, sell high" discipline</li>
          <li>Three asset classes: equities (growth), fixed income (stability/income), cash (liquidity)</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Strategic asset allocation is the most important determinant of long-term portfolio performance (Brinson study).</div>
      `
    },
    {
      title: "Dollar-Cost Averaging and Other Strategies",
      content: `
        <ul>
          <li><strong>Dollar-cost averaging (DCA)</strong> — investing a fixed dollar amount at regular intervals; buys more shares when prices are low, fewer when high; reduces average cost per share</li>
          <li><strong>Buy and hold</strong> — long-term passive strategy; minimizes taxes and transaction costs</li>
          <li><strong>Laddering (bonds)</strong> — purchasing bonds with staggered maturities to manage interest rate risk and reinvestment risk</li>
          <li><strong>Sector rotation</strong> — moving between sectors based on business cycle phase</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Modern Portfolio Theory (MPT)", def: "Framework showing that diversification reduces portfolio risk. Investors can achieve the highest return for a given level of risk through proper diversification." },
    { term: "Efficient Frontier", def: "The set of optimal portfolios that offer the highest expected return for each level of risk (standard deviation)." },
    { term: "CAPM", def: "Capital Asset Pricing Model: Expected Return = Rf + β × (Market Return − Rf). Relates expected return to systematic risk (beta)." },
    { term: "Security Market Line (SML)", def: "A line plotting expected return vs. beta under CAPM. Assets above SML = undervalued; below SML = overvalued." },
    { term: "Strategic Asset Allocation", def: "Long-term target allocation to asset classes based on client objectives and risk tolerance; periodically rebalanced." },
    { term: "Tactical Asset Allocation", def: "Short-term deviations from strategic targets to exploit perceived market opportunities." },
    { term: "Dollar-Cost Averaging", def: "Investing a fixed dollar amount at regular intervals regardless of price. Results in buying more shares when prices are low." },
    { term: "Active Management", def: "A portfolio management approach where the manager selects securities attempting to outperform a benchmark index." },
    { term: "Passive Management (Indexing)", def: "Replicating a market index rather than trying to beat it. Lower costs; most active managers fail to outperform long-term." },
    { term: "Rebalancing", def: "Periodically restoring a portfolio to its target asset allocation by selling overweighted assets and buying underweighted ones." },
    { term: "Bond Laddering", def: "Purchasing bonds with staggered maturities to reduce interest rate risk and provide regular liquidity as bonds mature." }
  ],
  quiz: [
    { q: "According to Modern Portfolio Theory, the key factor in portfolio diversification is:", options: ["The total number of securities in the portfolio", "The correlation between assets", "The market capitalization of each holding", "The duration of bond holdings"], answer: 1, explanation: "MPT emphasizes that what matters is the CORRELATION between assets. Low or negative correlation reduces portfolio volatility even with few holdings." },
    { q: "Using CAPM, if the risk-free rate is 3%, the market return is 10%, and a stock has beta of 1.5, the expected return is:", options: ["10.5%", "13.5%", "12%", "16.5%"], answer: 1, explanation: "Expected Return = 3% + 1.5 × (10% − 3%) = 3% + 1.5 × 7% = 3% + 10.5% = 13.5%." },
    { q: "Dollar-cost averaging benefits investors primarily by:", options: ["Guaranteeing a profit", "Timing the market at the lowest prices", "Reducing the average cost per share over time by buying more when prices are low", "Eliminating all market risk"], answer: 2, explanation: "DCA invests a fixed amount regularly — when prices are low, more shares are purchased; when high, fewer. Over time, this reduces the average cost per share." },
    { q: "Strategic asset allocation differs from tactical in that strategic:", options: ["Changes frequently based on market conditions", "Sets long-term target allocations based on client objectives, rebalanced periodically", "Only applies to bond portfolios", "Always overweights equities"], answer: 1, explanation: "Strategic allocation is the long-term, policy-driven target allocation. Tactical involves short-term deviations based on market views." },
    { q: "A stock plotting ABOVE the Security Market Line (SML) is considered:", options: ["Overvalued — avoid it", "Correctly valued", "Undervalued — offering more return than its risk warrants", "Too risky regardless of return"], answer: 2, explanation: "Above the SML = the stock offers more expected return than CAPM predicts for its beta level = undervalued. Below the SML = overvalued." },
    { q: "Bond laddering helps manage which two risks?", options: ["Credit risk and inflation risk", "Interest rate risk and reinvestment risk", "Currency risk and political risk", "Liquidity risk and default risk"], answer: 1, explanation: "A bond ladder staggers maturities: as each rung matures, proceeds can be reinvested at current rates (managing reinvestment risk), and not all bonds are affected equally by rate changes (managing interest rate risk)." },
    { q: "Passive (index) investing is characterized by:", options: ["Frequent trading to outperform the market", "Replicating a market index with low costs and minimal turnover", "High management fees and active security selection", "Concentrating in the best-performing sectors"], answer: 1, explanation: "Passive investing replicates an index — no active security selection, low turnover, low fees. Evidence shows most active managers underperform passive strategies long-term." }
  ]
},

22: {
  title: "Performance Measures",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Risk-adjusted return measures including Sharpe ratio, Treynor ratio, Jensen's alpha, and time-weighted vs. money-weighted returns.",
  concepts: [
    {
      title: "Risk-Adjusted Return Measures",
      content: `
        <p><strong>Sharpe Ratio</strong> — measures excess return per unit of TOTAL risk (standard deviation). Use to compare portfolios with different risk levels.</p>
        <div class="formula-box">Sharpe Ratio = (Portfolio Return − Risk-Free Rate) ÷ Standard Deviation</div>
        <p><strong>Treynor Ratio</strong> — measures excess return per unit of SYSTEMATIC risk (beta). Use for well-diversified portfolios.</p>
        <div class="formula-box">Treynor Ratio = (Portfolio Return − Risk-Free Rate) ÷ Beta</div>
        <p><strong>Jensen's Alpha (α)</strong> — measures actual return vs. CAPM-expected return. Positive alpha = outperformance.</p>
        <div class="formula-box">Alpha = Actual Return − [Rf + β × (Market Return − Rf)]</div>
        <div class="key-point">Higher Sharpe/Treynor = better risk-adjusted performance. Positive alpha = manager added value above what beta alone explains.</div>
      `
    },
    {
      title: "Time-Weighted vs. Money-Weighted Return",
      content: `
        <ul>
          <li><strong>Time-Weighted Return (TWR)</strong> — measures portfolio performance independent of the timing/size of external cash flows; preferred for evaluating manager performance; required by GIPS</li>
          <li><strong>Money-Weighted Return (MWR / IRR)</strong> — accounts for the timing and size of cash flows; reflects the actual investor experience; preferred from the client's perspective</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> TWR = manager performance (strips out client contributions/withdrawals). MWR = investor experience (includes their cash flow timing).</div>
      `
    },
    {
      title: "Benchmark Comparison",
      content: `
        <ul>
          <li><strong>Benchmark</strong> — a standard (usually an index) against which portfolio performance is measured</li>
          <li><strong>Tracking error</strong> — standard deviation of the difference between portfolio and benchmark returns</li>
          <li><strong>Information ratio</strong> — active return (alpha) ÷ tracking error; measures consistency of outperformance</li>
          <li>Common benchmarks: S&P 500 (large-cap U.S. equity), Bloomberg U.S. Aggregate (bonds), Russell 2000 (small-cap)</li>
        </ul>
      `
    },
    {
      title: "GIPS (Global Investment Performance Standards)",
      content: `
        <p><strong>GIPS</strong> — voluntary standards for how investment managers present performance data to prospective clients.</p>
        <ul>
          <li>Require time-weighted returns</li>
          <li>Require a minimum 5-year (or since inception) performance record</li>
          <li>Require composite presentation (all fee-paying accounts in similar mandates)</li>
          <li>Designed to prevent performance manipulation and "cherry-picking" best results</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Sharpe Ratio", def: "(Portfolio Return − Risk-Free Rate) ÷ Standard Deviation. Measures risk-adjusted return per unit of TOTAL risk. Higher = better." },
    { term: "Treynor Ratio", def: "(Portfolio Return − Risk-Free Rate) ÷ Beta. Measures excess return per unit of SYSTEMATIC risk. Useful for comparing diversified portfolios." },
    { term: "Jensen's Alpha", def: "Actual portfolio return minus CAPM-expected return. Positive alpha = manager outperformed relative to risk taken." },
    { term: "Time-Weighted Return (TWR)", def: "Performance measure that eliminates the effect of external cash flows. Best for evaluating portfolio manager skill. Required by GIPS." },
    { term: "Money-Weighted Return (MWR)", def: "Return that accounts for the timing and size of cash flows. Reflects the actual investor's experience. Equivalent to IRR." },
    { term: "Alpha", def: "Return earned beyond what is explained by the portfolio's beta (systematic risk). Positive alpha indicates manager skill." },
    { term: "Tracking Error", def: "Standard deviation of the difference between portfolio and benchmark returns. Low tracking error = portfolio closely follows benchmark." },
    { term: "GIPS", def: "Global Investment Performance Standards — voluntary framework for fair, comparable performance reporting by investment managers." }
  ],
  quiz: [
    { q: "Portfolio A has a Sharpe ratio of 1.2 and Portfolio B has a Sharpe ratio of 0.8. Which portfolio had better RISK-ADJUSTED performance?", options: ["Portfolio B — lower Sharpe is better", "Portfolio A — higher Sharpe ratio indicates more return per unit of total risk", "They are equal if their actual returns were the same", "Cannot be determined without knowing beta"], answer: 1, explanation: "Higher Sharpe ratio = more return per unit of total risk (standard deviation). Portfolio A's 1.2 is superior to Portfolio B's 0.8." },
    { q: "Jensen's Alpha measures:", options: ["Return per unit of total risk", "Return per unit of systematic risk", "Actual return minus the return predicted by CAPM given the portfolio's beta", "The difference between time-weighted and money-weighted returns"], answer: 2, explanation: "Alpha = Actual Return − CAPM Expected Return. It isolates manager skill — how much return was earned beyond what beta alone explains." },
    { q: "The Treynor ratio uses BETA rather than standard deviation as the risk measure because:", options: ["Beta is easier to calculate", "It's appropriate for well-diversified portfolios where unsystematic risk has been eliminated", "Standard deviation is not a valid risk measure", "Beta is always higher than standard deviation"], answer: 1, explanation: "In well-diversified portfolios, unsystematic risk is negligible — only systematic risk (beta) remains. Treynor is appropriate for comparing such portfolios." },
    { q: "Time-weighted return (TWR) is preferred for evaluating MANAGER performance because:", options: ["It's easier to calculate than MWR", "It eliminates the effect of external cash flows the manager doesn't control", "It always produces higher returns than MWR", "It accounts for investor behavior"], answer: 1, explanation: "TWR strips out the impact of investor deposits and withdrawals, isolating the manager's actual investment decisions — the true measure of manager skill." },
    { q: "A portfolio manager has a positive Jensen's alpha of 2%. This means:", options: ["The portfolio returned 2% total", "The portfolio underperformed CAPM expectations by 2%", "The portfolio returned 2% MORE than CAPM predicted given its level of systematic risk", "The manager took 2% less risk than the market"], answer: 2, explanation: "Positive alpha of 2% means the portfolio earned 2% more than CAPM would predict given its beta — evidence of manager skill or good security selection." }
  ]
},

23: {
  title: "Trading Securities",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Order types, market mechanics, margin accounts, short selling, and trading regulations.",
  concepts: [
    {
      title: "Order Types",
      content: `
        <ul>
          <li><strong>Market order</strong> — execute immediately at best available price; guaranteed execution, not price</li>
          <li><strong>Limit order</strong> — execute only at specified price or better; guaranteed price, not execution
            <ul>
              <li>Buy limit — at limit price or LOWER</li>
              <li>Sell limit — at limit price or HIGHER</li>
            </ul>
          </li>
          <li><strong>Stop order</strong> — becomes a market order when stop price is triggered; used to limit losses
            <ul>
              <li>Stop-loss (sell stop) — placed below market; triggered if price drops to stop</li>
              <li>Buy stop — placed above market; used to buy breakouts or cover short positions</li>
            </ul>
          </li>
          <li><strong>Stop-limit order</strong> — becomes a LIMIT order (not market) when stop price is hit; more control, less certain execution</li>
        </ul>
      `
    },
    {
      title: "Margin Accounts",
      content: `
        <p>Margin allows investors to borrow from their broker to buy more securities.</p>
        <ul>
          <li><strong>Regulation T</strong> — initial margin requirement set by Fed: <strong>50%</strong> (must deposit 50% of purchase price)</li>
          <li><strong>Maintenance margin</strong> — minimum equity level set by FINRA: <strong>25%</strong> for long positions</li>
          <li><strong>Margin call</strong> — issued when equity falls below maintenance margin; must deposit funds or sell securities</li>
        </ul>
        <div class="formula-box">Margin % = (Market Value − Loan) ÷ Market Value</div>
        <div class="exam-tip"><strong>Exam Tip:</strong> Reg T = 50% initial margin. FINRA maintenance = 25% long, 30% short. Broker firms can set higher requirements.</div>
      `
    },
    {
      title: "Short Selling",
      content: `
        <p><strong>Short selling</strong> — borrowing shares and selling them, hoping to repurchase at a lower price.</p>
        <ul>
          <li>Bearish strategy — profits when price falls</li>
          <li>Maximum gain = share price (stock can only fall to zero)</li>
          <li>Maximum loss = UNLIMITED (stock can rise indefinitely)</li>
          <li>Short seller must pay dividends to the lender of shares</li>
          <li><strong>Short squeeze</strong> — heavy short-selling followed by rapid price increase forces short sellers to cover, accelerating the rise</li>
          <li>Maintenance margin for short: <strong>30%</strong></li>
        </ul>
      `
    },
    {
      title: "Market Types and Trading Mechanisms",
      content: `
        <ul>
          <li><strong>Exchange markets</strong> — centralized, regulated (NYSE, NASDAQ)</li>
          <li><strong>OTC (Over-the-Counter) markets</strong> — decentralized, dealer-based; NASDAQ originated as OTC</li>
          <li><strong>Primary market</strong> — new securities issued (IPOs)</li>
          <li><strong>Secondary market</strong> — existing securities traded</li>
          <li><strong>Third market</strong> — exchange-listed securities traded OTC</li>
          <li><strong>Fourth market</strong> — institutions trade directly with each other (dark pools)</li>
          <li><strong>Bid price</strong> — what dealer pays to BUY from customer</li>
          <li><strong>Ask/offer price</strong> — what dealer charges to SELL to customer</li>
          <li><strong>Spread</strong> — difference between bid and ask; dealer's profit</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Market Order", def: "An order to buy or sell immediately at the best available price. Execution is guaranteed; price is not." },
    { term: "Limit Order", def: "An order to buy or sell at a specified price or better. Price is guaranteed; execution is not." },
    { term: "Stop Order", def: "An order that becomes a market order when the stock hits a specified stop price. Used to limit losses or protect profits." },
    { term: "Regulation T", def: "Federal Reserve regulation setting the initial margin requirement at 50% — investors must put up at least 50% cash when buying on margin." },
    { term: "Maintenance Margin", def: "The minimum equity percentage that must be maintained in a margin account. FINRA minimum: 25% for long positions." },
    { term: "Margin Call", def: "A broker's demand that an investor deposit more money when their margin account equity falls below the maintenance margin requirement." },
    { term: "Short Selling", def: "Borrowing shares and selling them, hoping to repurchase at a lower price. Bearish strategy with theoretically unlimited loss potential." },
    { term: "Short Squeeze", def: "A rapid price increase that forces short sellers to buy back shares quickly, further accelerating the price rise." },
    { term: "Bid-Ask Spread", def: "The difference between the bid price (what the dealer pays) and the ask price (what they charge). The dealer's profit on a transaction." },
    { term: "Fourth Market", def: "Direct institution-to-institution trading, often via dark pools, bypassing exchanges and broker-dealers." }
  ],
  quiz: [
    { q: "An investor places a sell limit order at $50. The order will execute:", options: ["Only if the stock falls to $50", "At $50 or higher", "At any price the market offers", "Only at exactly $50"], answer: 1, explanation: "A sell limit order executes at the limit price or HIGHER. The investor is setting a minimum acceptable selling price." },
    { q: "Regulation T sets the initial margin requirement at:", options: ["25%", "30%", "50%", "75%"], answer: 2, explanation: "Regulation T (set by the Federal Reserve) requires investors to put up at least 50% of the purchase price when buying securities on margin." },
    { q: "An investor short sells 100 shares at $40. If the stock rises to $60, the investor's loss is:", options: ["$40 per share ($4,000 total)", "$20 per share ($2,000 total)", "$60 per share ($6,000 total)", "Zero — short sellers are protected"], answer: 1, explanation: "Short seller borrowed shares at $40, now must buy back at $60. Loss = ($60 − $40) × 100 = $2,000." },
    { q: "A stop-loss order is placed:", options: ["Above the current market price to limit gains", "Below the current market price to limit losses on a long position", "At the current market price", "At the bid price only"], answer: 1, explanation: "A stop-loss (sell stop) is placed below the current market price. If the stock drops to that price, it triggers a sell order to limit further losses." },
    { q: "The bid-ask spread represents:", options: ["The investor's profit on a trade", "The broker's commission on each trade", "The dealer's profit on a principal transaction", "The difference between the fund's NAV and market price"], answer: 2, explanation: "The spread is the dealer's profit — they buy at the lower bid price and sell at the higher ask price. The difference is their compensation." },
    { q: "A short seller's maximum potential loss is:", options: ["The amount initially borrowed", "The original price of the shares", "Theoretically unlimited (stock can rise indefinitely)", "Limited to 50% of the original position"], answer: 2, explanation: "Short sellers profit when price falls. But since stock prices can rise without limit, a short seller's losses are theoretically unlimited." },
    { q: "A margin call is triggered when:", options: ["The account earns a profit above 50%", "The portfolio's equity falls below the maintenance margin requirement", "The investor wants to add more leverage", "The Reg T limit of 50% is exceeded"], answer: 1, explanation: "A margin call occurs when market declines cause the investor's equity in the account to fall below the maintenance margin minimum (25% for long positions)." }
  ]
},

24: {
  title: "Insurance-Based Products",
  section: "Section IV — Client Investment Recommendations & Strategies",
  description: "Variable annuities, variable life insurance, fixed annuities, and other insurance investment products.",
  concepts: [
    {
      title: "Annuity Overview",
      content: `
        <p>An <strong>annuity</strong> is a contract with an insurance company. The investor (annuitant) deposits money and the company promises future income payments.</p>
        <p><strong>Phases:</strong></p>
        <ul>
          <li><strong>Accumulation phase</strong> — money grows (tax-deferred); investor makes deposits</li>
          <li><strong>Distribution (annuitization) phase</strong> — insurance company makes regular payments to annuitant</li>
        </ul>
        <p><strong>Types:</strong></p>
        <ul>
          <li><strong>Immediate annuity</strong> — income payments begin immediately after lump-sum purchase</li>
          <li><strong>Deferred annuity</strong> — accumulation phase first, payments begin at a future date</li>
        </ul>
      `
    },
    {
      title: "Fixed vs. Variable Annuities",
      content: `
        <p><strong>Fixed annuity:</strong></p>
        <ul>
          <li>Guarantees a fixed interest rate during accumulation</li>
          <li>Guarantees fixed income payments during distribution</li>
          <li>Insurance company bears investment risk</li>
          <li>NOT a security — regulated by state insurance only</li>
        </ul>
        <p><strong>Variable annuity:</strong></p>
        <ul>
          <li>Returns linked to sub-accounts (similar to mutual funds)</li>
          <li>Investor bears investment risk</li>
          <li>Payments vary based on sub-account performance</li>
          <li>IS a security — regulated by SEC AND state insurance</li>
          <li>Must be sold with a prospectus</li>
          <li>Requires Series 6 or 7 license PLUS state insurance license</li>
        </ul>
        <div class="key-point">Fixed annuity = insurance product only. Variable annuity = both security AND insurance product.</div>
      `
    },
    {
      title: "Variable Annuity Features",
      content: `
        <ul>
          <li><strong>Sub-accounts</strong> — investment options similar to mutual funds; investor allocates among them</li>
          <li><strong>Death benefit</strong> — guarantees beneficiaries receive at least the amount invested (or the higher of account value/original investment)</li>
          <li><strong>Guaranteed minimum income benefit (GMIB)</strong> — guarantees a minimum income regardless of performance</li>
          <li><strong>Surrender charge</strong> — penalty for early withdrawal (typically declines over 6–8 years)</li>
          <li><strong>Tax treatment</strong> — grows tax-deferred; withdrawals taxed as ordinary income; 10% penalty before 59½</li>
          <li><strong>Mortality and expense (M&E) fee</strong> — annual fee for insurance benefits; typically 1–1.5%</li>
        </ul>
        <div class="exam-tip"><strong>Exam Tip:</strong> Variable annuities are generally NOT recommended for IRA accounts — they are already tax-deferred, so paying extra fees for the tax-deferral feature provides no additional benefit.</div>
      `
    },
    {
      title: "Variable Life Insurance",
      content: `
        <p><strong>Variable life insurance</strong> is a permanent life insurance policy with investment sub-accounts.</p>
        <ul>
          <li>Death benefit may vary based on sub-account performance (minimum guaranteed)</li>
          <li>Cash value accumulates tax-deferred in sub-accounts</li>
          <li>Policyholder bears investment risk</li>
          <li>IS a security — requires securities license to sell</li>
        </ul>
        <p><strong>Universal variable life</strong> — flexible premiums + investment sub-accounts; combines flexibility of universal with investment features of variable.</p>
        <p><strong>Fixed/Whole life</strong> — NOT a security; guaranteed cash value; not subject to securities regulation.</p>
      `
    },
    {
      title: "Annuity Payout Options",
      content: `
        <ul>
          <li><strong>Life only (straight life)</strong> — highest monthly payment; payments stop at death; no beneficiary protection</li>
          <li><strong>Life with period certain</strong> — payments for life, but guaranteed for a minimum period; if annuitant dies early, payments continue to beneficiary for the remaining period</li>
          <li><strong>Joint and survivor</strong> — payments continue for as long as either annuitant is alive; lower monthly payment</li>
          <li><strong>Lump sum</strong> — take the entire value at once</li>
        </ul>
      `
    }
  ],
  flashcards: [
    { term: "Variable Annuity", def: "An annuity contract where returns are tied to investment sub-accounts. Investor bears investment risk. Regulated as both a security and an insurance product." },
    { term: "Fixed Annuity", def: "An annuity with a guaranteed fixed interest rate and guaranteed income payments. Insurance company bears risk. NOT a security." },
    { term: "Sub-Accounts", def: "Investment options within a variable annuity or variable life policy, similar to mutual funds. Investor allocates contributions among sub-accounts." },
    { term: "Surrender Charge", def: "A penalty for withdrawing money from an annuity within the surrender period (typically 6–8 years). Declines over time." },
    { term: "Mortality and Expense (M&E) Fee", def: "Annual charge in a variable annuity for the insurance guarantees (death benefit). Typically 1–1.5% annually." },
    { term: "Variable Life Insurance", def: "Permanent life insurance with investment sub-accounts. Death benefit and cash value vary with sub-account performance. Is a security." },
    { term: "Life Only Annuity", def: "Annuity payout providing the highest monthly payment, but payments cease at the annuitant's death with nothing to beneficiaries." },
    { term: "Joint and Survivor Annuity", def: "Annuity payout continuing until both annuitants die. Lower monthly payment than life-only; protects surviving spouse." },
    { term: "Accumulation Phase", def: "The period during which an investor makes contributions to an annuity and the account grows tax-deferred." },
    { term: "Annuitization", def: "Converting an annuity's accumulated value into a stream of regular income payments. Once annuitized, the decision is generally irrevocable." }
  ],
  quiz: [
    { q: "A variable annuity is regulated as:", options: ["An insurance product only — regulated by state insurance commissions", "A security only — regulated by the SEC", "Both a security AND an insurance product", "A municipal security"], answer: 2, explanation: "Variable annuities are both securities (SEC, FINRA regulated, require securities license) AND insurance products (state insurance regulated, require insurance license)." },
    { q: "In a variable annuity, the investment risk is borne by:", options: ["The insurance company", "The SEC", "The state insurance commissioner", "The investor/annuitant"], answer: 3, explanation: "In a variable annuity, the investor bears the investment risk — returns depend on sub-account performance, which can go up or down." },
    { q: "Variable annuities are generally NOT recommended for IRA accounts because:", options: ["IRAs cannot hold annuities by law", "The tax-deferral is redundant (IRAs are already tax-deferred), while the extra fees reduce returns", "Variable annuities have no death benefit", "IRAs require guaranteed returns"], answer: 1, explanation: "IRAs are already tax-deferred — placing a tax-deferred variable annuity inside an IRA provides no additional tax benefit while charging extra fees (M&E, etc.)." },
    { q: "Which annuity payout option provides the HIGHEST monthly payment?", options: ["Joint and survivor", "Life with 20-year period certain", "Life only (straight life)", "Fixed period of 10 years"], answer: 2, explanation: "Life only (straight life) provides the highest payment because there is no guarantee of continued payments after death — no beneficiary protection." },
    { q: "A fixed annuity differs from a variable annuity in that a fixed annuity:", options: ["Is registered as a security with the SEC", "Requires a securities license to sell", "Guarantees a fixed interest rate and is NOT a security", "Invests in stock sub-accounts"], answer: 2, explanation: "Fixed annuities guarantee a fixed rate and are insurance products only — not securities. They are regulated solely by state insurance regulators." },
    { q: "To sell a variable annuity, a person must hold:", options: ["Only a state insurance license", "Only a Series 6 or Series 7 securities license", "Both a securities license AND a state insurance license", "A CFA designation and state insurance license"], answer: 2, explanation: "Selling variable annuities requires BOTH a securities license (Series 6 or 7) because they're securities, AND a state insurance license because they're insurance products." },
    { q: "Surrender charges on a variable annuity:", options: ["Are charged annually on all withdrawals", "Decrease over time and typically disappear after 6–8 years", "Are a one-time fee at the time of purchase", "Apply only to the investment gains, not the principal"], answer: 1, explanation: "Surrender charges are penalties for early withdrawal that typically decline each year over a 6–8 year period and eventually reach zero." },
    { q: "A joint and survivor annuity is most appropriate for:", options: ["A single investor seeking maximum income", "A married couple wanting income to continue for as long as either spouse lives", "An investor wanting to leave a lump sum to heirs", "A short-term investor with a 5-year horizon"], answer: 1, explanation: "Joint and survivor annuities continue payments until both spouses die — perfect for couples who want to ensure the surviving spouse maintains income." }
  ]
}

}); // end Object.assign
