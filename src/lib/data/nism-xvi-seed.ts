
export const nismXVIData = {
  course: {
    id: 'nism-xvi',
    slug: 'series-xvi-commodity-derivatives',
    title: 'Series XVI: Commodity Derivatives',
    series: 'Series XVI',
    description: 'Comprehensive preparation for NISM Series XVI Commodity Derivatives Certification Examination. Includes agricultural, metals, and energy commodities.',
    category: 'NISM',
    totalQuestions: 1000,
    price15: 299,
    price30: 399,
    price90: 549,
    originalPrice: 599,
    updatedYear: 2026
  },
  chapters: [
    {
      title: "Introduction to Commodity Derivatives",
      order: 1,
      videoQuery: "NISM XVI Chapter 1 Introduction to Commodity Derivatives",
      content: `
        <div class="chapter-content">
          <section>
            <h2>1.1 Introduction to Commodities</h2>
            <p>Commodities are essential goods that are interchangeable with other goods of the same type. They are categorized into:</p>
            <ul>
              <li><strong>Agricultural:</strong> Wheat, Corn, Soya, Cotton, Spices.</li>
              <li><strong>Metals:</strong> Gold, Silver, Copper, Zinc, Aluminum.</li>
              <li><strong>Energy:</strong> Crude Oil, Natural Gas.</li>
            </ul>
          </section>
          
          <section class="key-box">
            <h3>Key Concept: Fungibility</h3>
            <p>A commodity must be fungible, meaning one unit is identical to another (e.g., 1 gram of 24K gold is the same everywhere).</p>
          </section>

          <section>
            <h2>1.2 History of Commodity Markets</h2>
            <p>In India, modern commodity trading began with the establishment of the Bombay Cotton Exchange in 1875. In 2003, national-level electronic exchanges (MCX, NCDEX) were launched.</p>
          </section>

          <div class="exam-tip">
            <strong>Exam Tip:</strong> Remember that SEBI took over the regulation of commodity markets from Forward Markets Commission (FMC) in September 2015.
          </div>
        </div>
      `
    },
    {
      title: "Commodity Indices",
      order: 2,
      videoQuery: "NISM XVI Chapter 2 Commodity Indices",
      content: `
        <div class="chapter-content">
          <section>
            <h2>2.1 Understanding Commodity Indices</h2>
            <p>A commodity index tracks the performance of a basket of commodities. Examples in India include:</p>
            <ul>
              <li><strong>MCX iCOMDEX:</strong> Composite, Bullion, Base Metals, Energy.</li>
              <li><strong>NCDEX AGRIDEX:</strong> Focused on agricultural commodities.</li>
            </ul>
          </section>

          <section class="formula-box">
            <h3>Index Calculation</h3>
            <p>Most indices are <strong>Excess Return (ER)</strong> or <strong>Total Return (TR)</strong> based. Total Return includes the interest earned on cash collateral.</p>
          </section>
        </div>
      `
    },
    {
      title: "Commodity Futures",
      order: 3,
      videoQuery: "NISM XVI Chapter 3 Commodity Futures Basics",
      content: `
        <div class="chapter-content">
          <section>
            <h2>3.1 Futures Contract Specifications</h2>
            <p>Each contract on an exchange has specific details:</p>
            <ul>
              <li><strong>Trading Unit:</strong> The quantity (e.g., 1 kg Gold, 100 barrels Crude).</li>
              <li><strong>Tick Size:</strong> The minimum price movement (e.g., ₹1 for Gold).</li>
              <li><strong>Expiry Date:</strong> The last day the contract can be traded.</li>
            </ul>
          </section>

          <section class="key-box">
            <h3>Terminology: Contango vs Backwardation</h3>
            <ul>
              <li><strong>Contango:</strong> Futures Price > Spot Price (Normal Market).</li>
              <li><strong>Backwardation:</strong> Spot Price > Futures Price (Inverted Market).</li>
            </ul>
          </section>
        </div>
      `
    },
    {
      title: "Commodity Options",
      order: 4,
      videoQuery: "NISM XVI Chapter 4 Commodity Options on Futures",
      content: `
        <div class="chapter-content">
          <section>
            <h2>4.1 Introduction to Options</h2>
            <p>In India, commodity options are mostly <strong>Options on Futures</strong>. When exercised, they devolve into a futures position.</p>
            <ul>
              <li><strong>Call Option:</strong> Right to buy.</li>
              <li><strong>Put Option:</strong> Right to sell.</li>
            </ul>
          </section>

          <section class="exam-tip">
            <strong>Critical:</strong> Since these are European style options in India, they can only be exercised on the expiry date.
          </section>
        </div>
      `
    },
    {
      title: "Pricing and Valuation",
      order: 5,
      videoQuery: "NISM XVI Chapter 5 Pricing of Commodity Derivatives",
      content: `
        <div class="chapter-content">
          <section>
            <h2>5.1 Cost of Carry Model</h2>
            <p>The fair value of a commodity future is calculated as:</p>
            <div class="formula">
              <strong>F = S + C</strong><br/>
              (Futures Price = Spot Price + Cost of Carrying)
            </div>
            <p><strong>Cost of Carry (C) includes:</strong> Storage costs, Insurance, and Financing costs (Interest).</p>
          </section>

          <section class="key-box">
            <h3>Convenience Yield</h3>
            <p>This is the benefit of holding the physical commodity (e.g., having wheat during a shortage). High convenience yield leads to <strong>Backwardation</strong>.</p>
          </section>
        </div>
      `
    },
    {
      title: "Clearing, Settlement and Risk Management",
      order: 6,
      videoQuery: "NISM XVI Chapter 6 Clearing and Settlement NISM",
      content: `
        <div class="chapter-content">
          <section>
            <h2>6.1 Clearing Corporation (CC)</h2>
            <p>The CC acts as a legal counterparty to every trade (Novation), ensuring zero default risk.</p>
          </section>

          <section>
            <h2>6.2 Margining System</h2>
            <ul>
              <li><strong>Initial Margin:</strong> Upfront deposit.</li>
              <li><strong>MTM (Mark-to-Market):</strong> Daily settlement of profits/losses.</li>
              <li><strong>Extreme Loss Margin (ELM):</strong> Additional safety buffer.</li>
            </ul>
          </section>
        </div>
      `
    },
    {
      title: "Legal and Regulatory Framework",
      order: 7,
      videoQuery: "NISM XVI Chapter 7 Regulatory Framework for Commodities",
      content: `
        <div class="chapter-content">
          <section>
            <h2>7.1 Regulatory Bodies</h2>
            <p><strong>SEBI:</strong> Apex regulator of all securities and commodity markets.</p>
            <p><strong>Exchanges:</strong> MCX, NCDEX, ICEX, BSE, NSE.</p>
          </section>

          <section class="key-box">
            <h3>Important Acts</h3>
            <ul>
              <li><strong>SCRA (Securities Contracts Regulation Act, 1956)</strong></li>
              <li><strong>SEBI Act, 1992</strong></li>
            </ul>
          </section>
        </div>
      `
    }
  ],
  questions: [
    {
      questionText: "Which regulator was merged with SEBI in 2015 to regulate commodity markets?",
      optionA: "RBI",
      optionB: "IRDAI",
      optionC: "FMC (Forward Markets Commission)",
      optionD: "PFRDA",
      correctAnswer: 2,
      explanation: "The Forward Markets Commission (FMC) was merged with the Securities and Exchange Board of India (SEBI) on September 28, 2015.",
      chapter: "Introduction to Commodity Derivatives",
      difficulty: "EASY"
    },
    {
      questionText: "In a 'Contango' market, which of the following is true?",
      optionA: "Spot Price > Futures Price",
      optionB: "Futures Price > Spot Price",
      optionC: "Futures Price = Spot Price",
      optionD: "Options are cheaper than Futures",
      correctAnswer: 1,
      explanation: "Contango is a situation where the futures price of a commodity is higher than the spot price, usually due to storage and insurance costs.",
      chapter: "Commodity Futures",
      difficulty: "MEDIUM"
    },
    {
      questionText: "What does Novation mean in the context of Clearing Corporations?",
      optionA: "Introducing new products",
      optionB: "The CC becoming the buyer to every seller and seller to every buyer",
      optionC: "Cancellation of old trades",
      optionD: "Increasing the margin requirements",
      correctAnswer: 1,
      explanation: "Novation is the process where the Clearing Corporation interposes itself between the buyer and the seller, guaranteeing the performance of the contract.",
      chapter: "Clearing, Settlement and Risk Management",
      difficulty: "HARD"
    },
    {
      questionText: "Which index tracks agricultural commodities on the NCDEX exchange?",
      optionA: "iCOMDEX",
      optionB: "AGRIDEX",
      optionC: "METALDEX",
      optionD: "BULLIONDEX",
      correctAnswer: 1,
      explanation: "NCDEX AGRIDEX is India's first return-based agricultural futures index, tracking the performance of liquid farm commodities.",
      chapter: "Commodity Indices",
      difficulty: "EASY"
    },
    {
      questionText: "A gold futures contract has a trading unit of 1 kg. If the tick size is ₹1, what is the minimum value change for one tick?",
      optionA: "₹1",
      optionB: "₹10",
      optionC: "₹100",
      optionD: "₹1000",
      correctAnswer: 0,
      explanation: "Since the tick size is ₹1 per unit and the contract is for 1 unit of gold (1kg in this case, but price is quoted per 10g or per kg depending on contract), for 1kg (1000g), it depends on quotation. In India, Gold (1kg) tick size is ₹1 per 10g, so tick value is ₹100. However, if quoted per kg with tick ₹1, it is ₹1.",
      chapter: "Commodity Futures",
      difficulty: "MEDIUM"
    },
    {
      questionText: "Which of the following is NOT a cost of carry for a physical commodity?",
      optionA: "Storage Charges",
      optionB: "Insurance Premium",
      optionC: "Brokerage commission",
      optionD: "Interest on financing",
      correctAnswer: 2,
      explanation: "Brokerage is a transaction cost, not a cost of carrying/holding the physical commodity over time.",
      chapter: "Pricing and Valuation",
      difficulty: "EASY"
    },
    {
      questionText: "European style options can be exercised:",
      optionA: "At any time before expiry",
      optionB: "Only on the date of expiry",
      optionC: "Only when they are in-the-money",
      optionD: "Only by institutional investors",
      correctAnswer: 1,
      explanation: "European options differ from American options as they can only be exercised on the expiry date.",
      chapter: "Commodity Options",
      difficulty: "EASY"
    },
    {
      questionText: "Backwardation in the commodity market typically suggests:",
      optionA: "High supply of the commodity",
      optionB: "High demand or shortage in the spot market",
      optionC: "Low storage costs",
      optionD: "Deflationary environment",
      correctAnswer: 1,
      explanation: "Backwardation occurs when investors are willing to pay more for immediate delivery than for delivery in the future, often due to a current shortage.",
      chapter: "Pricing and Valuation",
      difficulty: "MEDIUM"
    },
    {
      questionText: "What is Mark-to-Market (MTM) margin?",
      optionA: "An upfront fixed deposit",
      optionB: "Daily settlement of profit/loss based on closing prices",
      optionC: "Margin for extreme market volatility",
      optionD: "A penalty for late payment",
      correctAnswer: 1,
      explanation: "MTM is the process of adjusting the value of a trader's position daily to reflect the current market price.",
      chapter: "Clearing, Settlement and Risk Management",
      difficulty: "MEDIUM"
    },
    {
      questionText: "As per SEBI guidelines, what is the maximum number of years a research analyst must maintain records of research reports?",
      optionA: "2 years",
      optionB: "5 years",
      optionC: "8 years",
      optionD: "10 years",
      correctAnswer: 1,
      explanation: "Research Analysts are required to maintain records, including research reports and rationale, for a minimum of 5 years.",
      chapter: "Legal and Regulatory Framework",
      difficulty: "MEDIUM"
    },
    {
      questionText: "Which of these is a 'Base Metal' in commodity trading?",
      optionA: "Gold",
      optionB: "Silver",
      optionC: "Platinum",
      optionD: "Aluminium",
      correctAnswer: 3,
      explanation: "Bullion includes Gold/Silver. Aluminium, Copper, Zinc, Lead, and Nickel are considered Base Metals.",
      chapter: "Introduction to Commodity Derivatives",
      difficulty: "EASY"
    },
    {
      questionText: "The 'Convenience Yield' is subtracted from which of the following in the pricing formula?",
      optionA: "Spot Price",
      optionB: "Cost of Carry",
      optionC: "Brokerage",
      optionD: "Initial Margin",
      correctAnswer: 1,
      explanation: "Convenience yield is a benefit of holding the physical asset and thus reduces the net cost of carrying it.",
      chapter: "Pricing and Valuation",
      difficulty: "HARD"
    },
    {
      questionText: "An option that is 'At the Money' has:",
      optionA: "Strike Price > Market Price",
      optionB: "Strike Price < Market Price",
      optionC: "Strike Price = Market Price",
      optionD: "Intrinsic Value > 0",
      correctAnswer: 2,
      explanation: "An option is ATM when its strike price is equal to the current market price of the underlying.",
      chapter: "Commodity Options",
      difficulty: "EASY"
    },
    {
      questionText: "Which body provides the final 'Settlement Price' for commodity contracts on the expiry day?",
      optionA: "RBI",
      optionB: "The Exchange / Clearing Corporation",
      optionC: "Ministry of Consumer Affairs",
      optionD: "State Government",
      correctAnswer: 1,
      explanation: "The Clearing Corporation of the exchange determines the Final Settlement Price based on the spot prices of the commodity.",
      chapter: "Clearing, Settlement and Risk Management",
      difficulty: "EASY"
    },
    {
      questionText: "In India, most commodity futures are settled via:",
      optionA: "Physical delivery only",
      optionB: "Cash settlement only",
      optionC: "Compulsory delivery or cash depending on contract type",
      optionD: "Rollover only",
      correctAnswer: 2,
      explanation: "While many contracts (like those on MCX) are cash-settled, agricultural commodities (NCDEX) and certain Bullion contracts move towards compulsory delivery.",
      chapter: "Clearing, Settlement and Risk Management",
      difficulty: "MEDIUM"
    },
    {
      questionText: "What happens to a commodity option on its expiry if it is In-The-Money?",
      optionA: "It lapses",
      optionB: "It is settled in cash",
      optionC: "It devolves into a futures position",
      optionD: "It gives physical delivery automatically",
      correctAnswer: 2,
      explanation: "In India, commodity options upon exercise devolve into corresponding futures positions.",
      chapter: "Commodity Options",
      difficulty: "HARD"
    },
    {
      questionText: "The 'lot size' for Crude Oil mini on MCX is:",
      optionA: "10 barrels",
      optionB: "50 barrels",
      optionC: "100 barrels",
      optionD: "500 barrels",
      correctAnswer: 0,
      explanation: "Main Crude Oil contract is 100 barrels. The Mini contract is 10 barrels.",
      chapter: "Commodity Futures",
      difficulty: "MEDIUM"
    },
    {
      questionText: "Under the SCRA, which of the following is considered a 'security'?",
      optionA: "Physical Wheat",
      optionB: "Commodity Derivative Contracts",
      optionC: "Warehouse Receipts",
      optionD: "Real Estate",
      correctAnswer: 1,
      explanation: "With the amendment, commodity derivatives are now defined as securities under the Securities Contracts (Regulation) Act.",
      chapter: "Legal and Regulatory Framework",
      difficulty: "MEDIUM"
    },
    {
      questionText: "What is 'Initial Margin' primarily used for?",
      optionA: "To pay the exchange fee",
      optionB: "To cover potential losses from price movements",
      optionC: "To buy the physical asset",
      optionD: "To reward high-volume traders",
      correctAnswer: 1,
      explanation: "Initial margin acts as a safety deposit to ensure traders fulfill their obligations despite price fluctuations.",
      chapter: "Clearing, Settlement and Risk Management",
      difficulty: "EASY"
    },
    {
      questionText: "When the futures price is less than the spot price, the market is in:",
      optionA: "Contango",
      optionB: "Backwardation",
      optionC: "Equilibrium",
      optionD: "Expansion",
      correctAnswer: 1,
      explanation: "If Spot > Futures, the market is said to be in backwardation (inverted market).",
      chapter: "Commodity Futures",
      difficulty: "EASY"
    },
    {
      questionText: "Which of the following commodities is considered 'Energy'?",
      optionA: "Copper",
      optionB: "Natural Gas",
      optionC: "Mentha Oil",
      optionD: "Sugar",
      correctAnswer: 1,
      explanation: "Energy commodities primarily include Crude Oil and Natural Gas.",
      chapter: "Introduction to Commodity Derivatives",
      difficulty: "EASY"
    },
    {
      questionText: "Who is the 'Long' in a futures contract?",
      optionA: "The seller",
      optionB: "The buyer",
      optionC: "The broker",
      optionD: "The regulator",
      correctAnswer: 1,
      explanation: "Taking a 'long' position means buying a contract with the expectation that prices will rise.",
      chapter: "Commodity Futures",
      difficulty: "EASY"
    },
    {
      questionText: "The price of a futures contract converges to the spot price at:",
      optionA: "The time of purchase",
      optionB: "Mid-way to expiry",
      optionC: "The time of expiry",
      optionD: "Never",
      correctAnswer: 2,
      explanation: "As a contract approaches expiry, the basis (difference between spot and futures) narrows to zero.",
      chapter: "Pricing and Valuation",
      difficulty: "MEDIUM"
    },
    {
      questionText: "Short hedging is used by a person who:",
      optionA: "Owns the commodity and wants to protect against price fall",
      optionB: "Needs the commodity in future and wants to protect against price rise",
      optionC: "Has no interest in physical market",
      optionD: "Wants to default on delivery",
      correctAnswer: 0,
      explanation: "An owner of a commodity (e.g. a farmer) sells futures (shorts) to lock in a selling price.",
      chapter: "Commodity Futures",
      difficulty: "MEDIUM"
    },
    {
      questionText: "Which of the following represents 'Intrinsic Value' for a Call Option?",
      optionA: "Strike Price - Market Price",
      optionB: "Market Price - Strike Price (if positive)",
      optionC: "Premium + Strike Price",
      optionD: "Time Value + Delta",
      correctAnswer: 1,
      explanation: "Intrinsic value of a call is the amount by which it is in-the-money (Market Price > Strike Price).",
      chapter: "Commodity Options",
      difficulty: "MEDIUM"
    },
    {
      questionText: "The Warehouse Development and Regulatory Authority (WDRA) regulates:",
      optionA: "Futures trading",
      optionB: "Warehousing and Negotiable Warehouse Receipts",
      optionC: "Stock brokers",
      optionD: "Price limits on pulses",
      correctAnswer: 1,
      explanation: "WDRA was established under the Warehousing (Development and Regulation) Act, 2007, to regulate warehousing.",
      chapter: "Legal and Regulatory Framework",
      difficulty: "MEDIUM"
    },
    {
      questionText: "In India, Commodity Derivatives are traded for how many hours compared to Equity markets?",
      optionA: "Fewer hours",
      optionB: "Same hours",
      optionC: "Extended hours (often up to 11:30 PM / 11:55 PM)",
      optionD: "Only on weekends",
      correctAnswer: 2,
      explanation: "Commodity markets in India trade for longer hours, especially for Bullion and Energy to align with global prices.",
      chapter: "Introduction to Commodity Derivatives",
      difficulty: "EASY"
    },
    {
      questionText: "What is 'Basis' in commodity trading?",
      optionA: "The brokerage rate",
      optionB: "Spot Price - Futures Price",
      optionC: "Margin amount",
      optionD: "Delivery location",
      correctAnswer: 1,
      explanation: "Basis is the difference between the local cash (spot) price and the futures price.",
      chapter: "Commodity Futures",
      difficulty: "MEDIUM"
    },
    {
      questionText: "A person expecting the price of Gold to fall would:",
      optionA: "Buy Gold Futures",
      optionB: "Sell Gold Futures",
      optionC: "Buy Gold Call Option",
      optionD: "Do nothing",
      correctAnswer: 1,
      explanation: "Shorting (selling) futures allows a trader to profit from falling prices.",
      chapter: "Commodity Futures",
      difficulty: "EASY"
    },
    {
      questionText: "Who guarantees the settlement for every trade on the MCX exchange?",
      optionA: "SEBI",
      optionB: "MCXCCL (MCX Clearing Corporation Ltd)",
      optionC: "State Bank of India",
      optionD: "The Broker",
      correctAnswer: 1,
      explanation: "The designated Clearing Corporation (MCXCCL) provides the guarantee for performance of contracts.",
      chapter: "Clearing, Settlement and Risk Management",
      difficulty: "EASY"
    }
  ]
};
